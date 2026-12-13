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


// Dashboard trend
export interface DashboardTrend {
  value: string;
  direction: "up" | "down" | "neutral";
}

// Main platform statistics
export interface AdminDashboardStatistics {
  totalUsers: number;
  totalDeposits: number;
  totalWithdrawals: number;
  totalInvested: number;
  trends: {
    users: DashboardTrend;
    deposits: DashboardTrend;
    withdrawals: DashboardTrend;
    investments: DashboardTrend;
  };
}

// Pending requests
export interface PendingRequestItem {
  count: number;
  amount: number;
}

export interface PendingRequests {
  deposits: PendingRequestItem;
  withdrawals: PendingRequestItem;
}

// Investment overview
export interface InvestmentDistribution {
  plan: string;
  amount: number;
  percentage: number;
}

export interface InvestmentOverview {
  activeInvestmentCount: number;
  investedCapital: number;
  roiCredited: number;
  distribution: InvestmentDistribution[];
}

// Financial summary
export interface FinancialSummary {
  totalDeposits: number;
  totalWithdrawals: number;
  netDifference: number;
}

// Recent transactions
export interface AdminRecentTransaction {
  id: string;
  name: string;
  email: string;
  type: string;
  asset: CryptoAsset;
  amount: number;
  cryptoAmount: number;
  status: "Completed" | "Pending" | "Rejected" | "Failed";
  date: string;
}

// Recently registered users
export interface AdminRecentUser {
  id: string;
  name: string;
  email: string;
  date: string;
  status: string;
  initials: string;
}

// Complete admin dashboard response
export interface AdminDashboardResponse {
  success: boolean;
  statistics: AdminDashboardStatistics;
  pendingRequests: PendingRequests;
  investmentOverview: InvestmentOverview;
  financialSummary: FinancialSummary;
  recentTransactions: AdminRecentTransaction[];
  recentUsers: AdminRecentUser[];
}


export type AdminUserStatus = "Active" | "Inactive" | "Suspended";

// Individual registered user
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  username: string;
  country: string;
  phone: string;
  joined: string;
  balance: number;
  invested: number;
  status: AdminUserStatus;
}

// Overall user statistics
export interface AdminUsersStatistics {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  suspendedUsers: number;
}

// Pagination information
export interface AdminUsersPagination {
  page: number;
  limit: number;
  totalUsers: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Complete admin users API response
export interface GetUsersResponse {
  success: boolean;
  statistics: AdminUsersStatistics;
  pagination: AdminUsersPagination;
  users: AdminUser[];
}

// Optional query parameters for fetching users
export interface GetUsersParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: AdminUserStatus | "All";
}



// ==========================================
// WITHDRAWALS
// ==========================================

export type WithdrawalStatus =
  | "pending"
  | "processing"
  | "completed"
  | "rejected"
  | "failed";

export interface Withdrawal {
  id: string;
  withdrawalId: string;

  user: string;
  email: string;

  asset: CryptoAsset;
  network: string;
  networkCode: string;

  destinationAddress: string;

  // Gross amount requested
  amount: number;

  // Fee deducted from gross amount
  feeAmount: number;

  // Net amount sent to the investor
  netAmount: number;

  // USD snapshots
  priceUSD: number;
  amountUSD: number;
  feeAmountUSD: number;
  netAmountUSD: number;

  status: WithdrawalStatus;

  txHash: string | null;

  rejectionReason: string;
  failureReason: string;

  reviewedBy: {
    _id: string;
    name: string;
    email: string;
  } | null;

  reviewedAt: string | null;
  completedAt: string | null;

  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface WithdrawalSummary {
  totalRequests: number;
  pending: number;
  processing: number;
  completed: number;
  rejected: number;
  failed: number;
  pendingValueUSD: number;
}

export interface WithdrawalPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GetWithdrawalsParams {
  search?: string;
  asset?: CryptoAsset | "All";
  status?: WithdrawalStatus | "All";
  page?: number;
  limit?: number;
}

export interface GetAllWithdrawalsResponse {
  success: boolean;
  summary: WithdrawalSummary;
  pagination: WithdrawalPagination;
  withdrawals: Withdrawal[];
}

export interface WithdrawalDetailsResponse {
  success: boolean;
  withdrawal: Withdrawal & {
    userId: string | null;
  };
}

export interface WithdrawalActionResponse {
  success: boolean;
  message: string;
  withdrawal: {
    id?: string;
    withdrawalId: string;
    status: WithdrawalStatus;
    txHash?: string | null;
    completedAt?: string | null;
    refundAmount?: number;
    asset?: CryptoAsset;
    walletBalance?: number;
    walletTotalBalanceUSD?: number;
    reviewedAt?: string;
  };
}

export interface CompleteWithdrawalPayload {
  txHash: string;
}

export interface RejectWithdrawalPayload {
  reason: string;
}

export interface FailWithdrawalPayload {
  reason: string;
}
