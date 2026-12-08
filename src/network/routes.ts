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

        dashboard: '/admin/dashboard',
        
    }
}

export default routes;