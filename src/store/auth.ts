import { users } from '@/mockData';
import type { AuthForm } from '@/Models/auth';
import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {

    state: () => ({
        isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
        error: null as null | string
    }),

    actions: {
        login(data: AuthForm) {
            const user = users.find(u => u.username === data.userName && u.password === data.password);
            if (user) {
                this.isAuthenticated = true;
                localStorage.setItem('isAuthenticated', String(this.isAuthenticated));
                return {
                    data: { username: user.username },
                    error: null,
                    status: true,
                };
            } else {
                this.error = 'نام کاربری یا رمز عبور نا معتبر است';
                return {
                    data: null,
                    error: this.error,
                    status: false,
                };
            }
        },

        logout() {
            this.isAuthenticated = false;
            localStorage.removeItem('isAuthenticated');
        },
    }
})
