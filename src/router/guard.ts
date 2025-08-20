import { useAuthStore } from '@/store/auth'
import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'

export function authGuard(
    to: RouteLocationNormalized,
    next: NavigationGuardNext
) {
    const authStore = useAuthStore()
    if (to.name !== 'Login' && !authStore.isAuthenticated) next({ name: 'Login' })
    else if (to.name === 'Login' && authStore.isAuthenticated)
        next({ name: 'LandingPage' })
    else next()
}
