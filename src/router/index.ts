import { createRouter, createWebHistory } from 'vue-router';
import MainRoutes from './MainRoutes';
import AuthRoutes from './AuthRoutes';
import { authGuard } from './guard';

export const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: '/:pathMatch(.*)*',
      component: () =>
        import('@/views/pages/maintenance/error/Error404Page.vue'),
    },
    {
      path: '/forbidden',
      component: () =>
        import('@/views/pages/maintenance/error/Error404Page.vue'),
    },
    MainRoutes,
    AuthRoutes,
  ],
});


router.beforeEach((to, from, next) => authGuard(to, next))
