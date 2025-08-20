<template>
  <v-locale-provider>
    <v-app theme="lightThemes">
      <VerticalSidebarVue />
      <VerticalHeaderVue />

      <v-main>
        <v-container
          fluid
          class="page-wrapper"
        >
          <div>
            <RouterView />
          </div>
        </v-container>
        <v-container
          fluid
          class="pt-0"
        >
        </v-container>
      </v-main>
    </v-app>
  </v-locale-provider>
</template>

<script setup lang="ts">
import { RouterView, useRoute, useRouter } from 'vue-router';
import VerticalSidebarVue from './vertical-sidebar/VerticalSidebar.vue';
import VerticalHeaderVue from './vertical-header/VerticalHeader.vue';
</script>


