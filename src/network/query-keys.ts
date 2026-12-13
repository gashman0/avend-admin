const queryKeys = {
    users: {
        getMe: ['me', 'getMe'] as const,
        getUsers: ['users', 'getUsers'] as const,
        getDeposits: ['deposits', 'getDeposits'] as const,
        getDepositDetail: ['depositDetail', 'getDepositDetail'] as const,

        getWithdrawals: ["withdrawals", "getWithdrawals"] as const,
        getWithdrawalDetail: ["withdrawalDetail", "getWithdrawalDetail"] as const,

        getAdminDashboard: ['adminDashboard', 'getAdminDashboard'] as const,
    },
}

export default queryKeys;