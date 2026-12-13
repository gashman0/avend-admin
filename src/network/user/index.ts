import api from "../../api/axios";
import routes from "../routes";
import type{ RejectDepositPayload, GetUsersParams, GetWithdrawalsParams, CompleteWithdrawalPayload, RejectWithdrawalPayload, FailWithdrawalPayload } from "./types";




export const me = async () => {
    try {
        const response = await api.get(routes.dashboard.me);

        return response.data;
    } catch (error) {
        throw error;
    }
}

export const users = async (params: GetUsersParams) => {
  const response = await api.get(routes.dashboard.users, {
    params,
  });

  return response.data;
};

export const deposits = async () => {
    try {
        const response = await api.get(routes.dashboard.deposits);

        return response.data;
    } catch (error) {
        throw error;
    }
}

export const depositDetail = async (depositId: string) => {
  const response = await api.get(
    `/admin/deposits/${depositId}`
    // routes.dashboard.deposit
  );

  return response.data;
};

export const approveDeposit = async (depositId: string) => {
  const response = await api.patch(
    `/admin/deposits/${depositId}/approve`
  );

  return response.data;
};

export const rejectDeposit = async (
  depositId: string,
  payload: RejectDepositPayload
) => {
  const response = await api.patch(
    `/admin/deposits/${depositId}/reject`,
    payload
  );

  return response.data;
};

export const dashboard = async () => {
  try {
    const response = await api.get(routes.dashboard.dashboard);

    return response.data;
  } catch (error) {
    throw error;
  }
}


// ==========================================
// WITHDRAWALS
// ==========================================

// Get all withdrawals
export const withdrawals = async (params: GetWithdrawalsParams) => {
  const response = await api.get(routes.dashboard.withdrawals, {
    params,
  });

  return response.data;
};

// Get withdrawal details
export const withdrawalDetail = async (withdrawalId: string) => {
  const url = routes.dashboard.withdrawal.replace(":id", withdrawalId);

  const response = await api.get(url);

  return response.data;
};

// Move withdrawal to processing
export const processWithdrawal = async (withdrawalId: string) => {
  const url = routes.dashboard.processWithdrawal.replace(
    ":id",
    withdrawalId
  );

  const response = await api.patch(url);

  return response.data;
};

// Complete withdrawal with blockchain transaction hash
export const completeWithdrawal = async (
  withdrawalId: string,
  payload: CompleteWithdrawalPayload
) => {
  const url = routes.dashboard.completeWithdrawal.replace(
    ":id",
    withdrawalId
  );

  const response = await api.patch(url, payload);

  return response.data;
};

// Reject pending withdrawal
export const rejectWithdrawal = async (
  withdrawalId: string,
  payload: RejectWithdrawalPayload
) => {
  const url = routes.dashboard.rejectWithdrawal.replace(
    ":id",
    withdrawalId
  );

  const response = await api.patch(url, payload);

  return response.data;
};

// Mark processing withdrawal as failed
export const failWithdrawal = async (
  withdrawalId: string,
  payload: FailWithdrawalPayload
) => {
  const url = routes.dashboard.failWithdrawal.replace(
    ":id",
    withdrawalId
  );

  const response = await api.patch(url, payload);

  return response.data;
};
