import api from "../../api/axios";
import routes from "../routes";
import type{ RejectDepositPayload, GetUsersParams } from "./types";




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