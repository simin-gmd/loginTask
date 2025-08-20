<script setup lang="ts">
import { useRouter } from 'vue-router';
const router = useRouter();
const checkRole = () => {
  if(!localStorage.getItem('roleName')){
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    router.push('/auth/login')
  }else{
    router.push('/')
  }
}

</script>

<template>
  <v-row no-gutters class="h-screen">
    <v-col class="d-flex align-center justify-center">
      <div class="text-center">
        <div class="CardMediaWrapper">
          <img src="@/assets/images/maintenance/img-error-bg.svg" alt="grid" class="w-100" />
          <img src="@/assets/images/maintenance/img-error-blue.svg" alt="grid" class="CardMediaParts" />
          <img src="@/assets/images/maintenance/img-error-text.svg" alt="build" class="CardMediaBuild" />
          <img src="@/assets/images/maintenance/img-error-purple.svg" alt="build" class="CardMediaBuild" />
        </div>
        <h1 class="text-h1">صفحه یافت نشد!</h1>
        <p>
          <small>برای خروج از این صفحه روی دکمه زیر کلیک کنید</small>
        </p>
        <v-btn variant="flat" color="primary" class="mt-4" @click="checkRole()" to="/" append-icon="mdi-home">
          خانه</v-btn>
      </div>
    </v-col>
  </v-row>
</template>
<style lang="scss">
.CardMediaWrapper {
  max-width: 720px;
  margin: 0 auto;
  position: relative;
}

.CardMediaBuild {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  animation: 5s bounce ease-in-out infinite;
}

.CardMediaParts {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  animation: 10s blink ease-in-out infinite;
}
</style>
