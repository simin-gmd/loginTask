
const MainRoutes = {
  path: '/main',
  meta: {
    requiresAuth: true,
  },
  redirect: '/main/dashboard/default',
  component: () => import('@/layouts/full/FullLayout.vue'),
  children: [
    {
      name: 'LandingPage',
      path: '/',
      component: () =>
        import('@/views/dashboards/DefaultDashboard.vue'),

    },

  ],
};

export default MainRoutes;
