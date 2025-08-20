<template>
  <v-app-bar
    elevation="0"
    height="80"
  >
    <v-btn
      class="hidden-md-and-down text-secondary"
      color="lightsecondary"
      icon
      rounded="sm"
      variant="flat"
      size="small"
    >
      <Menu2Icon
        size="20"
        stroke-width="1.5"
      />
    </v-btn>
    <v-btn
      class="hidden-lg-and-up text-secondary ms-3"
      color="lightsecondary"
      icon
      rounded="sm"
      variant="flat"
      size="small"
    >
      <Menu2Icon
        size="20"
        stroke-width="1.5"
      />
    </v-btn>

    <v-spacer />

    <v-btn
      color="lightWhite"
      icon
      @click="logout"
    >
      <LogoutIcon size="30" />
    </v-btn>
  </v-app-bar>
</template>

<script setup lang="ts">
import { LogoutIcon } from 'vue-tabler-icons';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth';

const authStore = useAuthStore();
const router = useRouter();

const logout = () => {
  authStore.logout();

  router.push({ name: 'Login', replace: true });
};
</script>
