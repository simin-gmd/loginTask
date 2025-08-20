const AuthRoutes = {
  path: '/auth',
  component: () => import('@/layouts/blank/BlankLayout.vue'),
  children: [
    {
      name: 'Login',
      path: '/auth/login',
      component: () => import('@/views/auth/LoginPage.vue'),
    },
    {
      name: 'Error 404',
      path: '/pages/error',
      component: () =>
        import('@/views/pages/maintenance/error/Error404Page.vue'),
    },
  ],
};

export default AuthRoutes;
