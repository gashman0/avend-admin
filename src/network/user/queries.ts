import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import {
  me,
  users,
  deposits,
  depositDetail,
  approveDeposit,
  rejectDeposit,
  dashboard,
  withdrawals,
  withdrawalDetail,
  processWithdrawal,
  completeWithdrawal,
  rejectWithdrawal,
  failWithdrawal,
} from ".";
import queryKeys from "../query-keys";
import type {
  MeResponse,
  GetAllDepositsResponse,
  DepositDetailsResponse,
  RejectDepositPayload,
  AdminDashboardResponse,
  GetUsersResponse,
  GetUsersParams,
  GetAllWithdrawalsResponse, 
  WithdrawalActionResponse,
  GetWithdrawalsParams,
  WithdrawalDetailsResponse,
  CompleteWithdrawalPayload,
} from "./types";
import { AxiosError } from "axios";

export const useMe = () => {
  return useQuery<MeResponse>({
    queryKey: [queryKeys.users.getMe],
    queryFn: me,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useUsers = (params: GetUsersParams) => {
  return useQuery<GetUsersResponse>({
    queryKey: [queryKeys.users.getUsers, params],
    queryFn: () =>users(params),
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchInterval: false,
    placeholderData: keepPreviousData,
  });
};

export const useDeposits = () => {
  return useQuery<GetAllDepositsResponse>({
    queryKey: [queryKeys.users.getDeposits],
    queryFn: deposits,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchInterval: false,
  });
};

export const useDepositDetail = (depositId: string) => {
  return useQuery<DepositDetailsResponse>({
    queryKey: [queryKeys.users.getDepositDetail, depositId],
    queryFn: () => depositDetail(depositId),
    enabled: !!depositId,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

// Approve deposit
export const useApproveDeposit = () => {
  const queryClient = useQueryClient();

  return useMutation<
    unknown,
    AxiosError<{ message: string }>,
    { depositId: string }
  >({
    mutationFn: ({ depositId }) => approveDeposit(depositId),

    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: [queryKeys.users.getDeposits],
        }),
        queryClient.invalidateQueries({
          queryKey: [
            queryKeys.users.getDepositDetail,
            variables.depositId,
          ],
        }),
      ]);
    },
  });
};


// Reject deposit
export const useRejectDeposit = () => {
  const queryClient = useQueryClient();

  return useMutation<
    unknown,
    AxiosError<{ message: string }>,
    { depositId: string; reason: string }
  >({
    mutationFn: ({ depositId, reason }) =>
      rejectDeposit(depositId, { reason }),

    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: [queryKeys.users.getDeposits],
        }),
        queryClient.invalidateQueries({
          queryKey: [
            queryKeys.users.getDepositDetail,
            variables.depositId,
          ],
        }),
      ]);
    },
  });
};

export const useDashboard = () => {
  return useQuery<AdminDashboardResponse>({
    queryKey: [queryKeys.users.getAdminDashboard],
    queryFn: dashboard,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })
}


// ==========================================
// WITHDRAWAL QUERIES
// ==========================================

// Get all withdrawals
export const useWithdrawals = (params: GetWithdrawalsParams) => {
  return useQuery<GetAllWithdrawalsResponse>({
    queryKey: [queryKeys.users.getWithdrawals, params],
    queryFn: () => withdrawals(params),
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchInterval: false,
    placeholderData: keepPreviousData,
  });
};

// Get withdrawal details
export const useWithdrawalDetail = (withdrawalId: string) => {
  return useQuery<WithdrawalDetailsResponse>({
    queryKey: [
      queryKeys.users.getWithdrawalDetail,
      withdrawalId,
    ],
    queryFn: () => withdrawalDetail(withdrawalId),
    enabled: !!withdrawalId,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

// Shared cache invalidation
const invalidateWithdrawalQueries = async (
  queryClient: ReturnType<typeof useQueryClient>,
  withdrawalId?: string
) => {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: [queryKeys.users.getWithdrawals],
    }),

    queryClient.invalidateQueries({
      queryKey: [queryKeys.users.getAdminDashboard],
    }),

    ...(withdrawalId
      ? [
          queryClient.invalidateQueries({
            queryKey: [
              queryKeys.users.getWithdrawalDetail,
              withdrawalId,
            ],
          }),
        ]
      : []),
  ]);
};

// Move withdrawal to processing
export const useProcessWithdrawal = () => {
  const queryClient = useQueryClient();

  return useMutation<
    WithdrawalActionResponse,
    AxiosError<{ message: string }>,
    { withdrawalId: string }
  >({
    mutationFn: ({ withdrawalId }) =>
      processWithdrawal(withdrawalId),

    onSuccess: async (_, variables) => {
      await invalidateWithdrawalQueries(
        queryClient,
        variables.withdrawalId
      );
    },
  });
};

// Complete withdrawal
export const useCompleteWithdrawal = () => {
  const queryClient = useQueryClient();

  return useMutation<
    WithdrawalActionResponse,
    AxiosError<{ message: string }>,
    {
      withdrawalId: string;
      payload: CompleteWithdrawalPayload;
    }
  >({
    mutationFn: ({ withdrawalId, payload }) =>
      completeWithdrawal(withdrawalId, payload),

    onSuccess: async (_, variables) => {
      await invalidateWithdrawalQueries(
        queryClient,
        variables.withdrawalId
      );
    },
  });
};

// Reject withdrawal
export const useRejectWithdrawal = () => {
  const queryClient = useQueryClient();

  return useMutation<
    WithdrawalActionResponse,
    AxiosError<{ message: string }>,
    {
      withdrawalId: string;
      reason: string;
    }
  >({
    mutationFn: ({ withdrawalId, reason }) =>
      rejectWithdrawal(withdrawalId, { reason }),

    onSuccess: async (_, variables) => {
      await invalidateWithdrawalQueries(
        queryClient,
        variables.withdrawalId
      );
    },
  });
};

// Mark withdrawal as failed
export const useFailWithdrawal = () => {
  const queryClient = useQueryClient();

  return useMutation<
    WithdrawalActionResponse,
    AxiosError<{ message: string }>,
    {
      withdrawalId: string;
      reason: string;
    }
  >({
    mutationFn: ({ withdrawalId, reason }) =>
      failWithdrawal(withdrawalId, { reason }),

    onSuccess: async (_, variables) => {
      await invalidateWithdrawalQueries(
        queryClient,
        variables.withdrawalId
      );
    },
  });
};
