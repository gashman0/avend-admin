const routes = {
    auth: {
        login: '/admin/login',
        logout: '/admin/logout',
    },

    dashboard: {
        me: '/admin/me',
        users: '/admin/users',

        deposits: '/admin/deposits',
        deposit: '/admin/deposits/:id',
        approveDeposit: '/admin/deposits/:id/approve',
        rejectDeposit: '/admin/deposits/:id/reject',

        withdrawals: "/admin/withdrawals",
        withdrawal: "/admin/withdrawals/:id",
        processWithdrawal: "/admin/withdrawals/:id/process",
        completeWithdrawal: "/admin/withdrawals/:id/complete",
        rejectWithdrawal: "/admin/withdrawals/:id/reject",
        failWithdrawal: "/admin/withdrawals/:id/fail",

        transactions: "/admin/transactions",
        investments: "/admin/investments",

        investmentPlans: "/admin/investment-plans",
        investmentPlan: "/admin/investment-plans/:id",
        updateInvestmentPlanStatus: "/admin/investment-plans/:id/status",

        referrals: "/admin/referrals",

        dashboard: '/admin/dashboard',
        
    }
}

export default routes;