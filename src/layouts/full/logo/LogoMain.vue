<template>
  <div class="logo">
    <RouterLink
      :to="{ name: 'LandingPage' }"
      class="text-decoration-none text-black"
    >
      <v-img
        width="150"
        class="mx-auto rounded-circle"
        src="/images/MainLogo.jpg"
        lazy-src="/images/MainLogo.jpg"
      />

      <h5 class="h5 text-black pt-2">املاک داران</h5>
    </RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>
