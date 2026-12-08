import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import {
  me,
  users,
  deposits,
  depositDetail,
  approveDeposit,
  rejectDeposit,
  dashboard
} from ".";
import queryKeys from "../query-keys";
import type {
  MeResponse,
  GetAllDepositsResponse,
  DepositDetailsResponse,
  RejectDepositPayload,
  AdminDashboardResponse,
  GetUsersResponse,
  GetUsersParams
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