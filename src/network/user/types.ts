export interface MeResponse {
  name: string;
  email: string;
}

export interface ApproveDepositPayload {
  depositId: string;
}

export interface RejectDepositPayload {
  reason: string;
}


export type CryptoAsset = "BTC" | "ETH" | "USDT" | "BNB" | "SOL";

export type DepositStatus = "Pending" | "Approved" | "Rejected";

export interface Deposit {
  id: string;
  user: string;
  email: string;
  asset: CryptoAsset;
  network: string;
  amount: string;
  usdValue: string;
  txid: string;
  walletAddress: string;
  date: string;
  status: DepositStatus;
  proofImage: string;
}

export interface DepositSummary {
  totalRequests: number;
  pending: number;
  approved: number;
  rejected: number;
  pendingValueUSD: number;
}

export interface DepositPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GetAllDepositsResponse {
  success: boolean;
  summary: DepositSummary;
  pagination: DepositPagination;
  deposits: Deposit[];
}

export interface DepositDetailsResponse {
  success: boolean;
  deposit: Deposit & {
    amountValue: number;
    amountUSD: number;
    priceUSD: number;
    rejectionReason: string;
    reviewedAt: string | null;
    reviewedBy: {
      _id: string;
      name: string;
      email: string;
    } | null;
  };
}

export interface DepositReviewResponse {
  success: boolean;
  message: string;
  deposit: {
    id: string;
    status: "approved" | "rejected";
    rejectionReason?: string;
  };
}
