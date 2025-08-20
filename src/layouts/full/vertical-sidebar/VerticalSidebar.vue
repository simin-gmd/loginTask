<template>
  <v-navigation-drawer
    left
    v-model="drawer"
    elevation="0"
    rail-width="75"
    mobile-breakpoint="lg"
    app
    class="leftSidebar"
    expand-on-hover
  >
    <!---Logo part -->
    <div class="logoSideBar pa-2 py-4">
      <RouterLink to="/">
        <v-img
          class="mx-auto"
          src="/images/main/logotext.png"
          lazy-src="/images/main/logotext.png"
        />
      </RouterLink>
    </div>

    <perfect-scrollbar class="scrollnavbar">
      <v-list class="pa-4">
        <!---Menu Loop -->
        <template
          v-for="(item, i) in sidebarMenu"
          :key="i"
        >
          <NavGroup
            :item="item"
            v-if="item.header"
            :key="item.title"
          />
          <!---Item Divider -->
          <v-divider
            class="my-3"
            v-else-if="item.divider"
          />
          <!---If Has Child -->
          <NavCollapse
            class="leftPadding"
            :item="item"
            :level="0"
            v-else-if="item.children"
          />
          <!---Single Item-->
          <v-list-item>
            {{ item.title }}
          </v-list-item>
        </template>
      </v-list>
    </perfect-scrollbar>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { ref, shallowRef, type Ref } from 'vue';
import useSideBar from './sidebarItem';
import NavGroup from './NavGroup/NavGroup.vue';
import NavCollapse from './NavCollapse/NavCollapse.vue';
import { RouterLink } from 'vue-router';
const { sidebarItem } = useSideBar();
const sidebarMenu: Ref<any> = shallowRef(sidebarItem);
const drawer = ref(true);
</script>

<style scoped lang="scss">
.logoSideBar {
  margin: 0 auto;
  height: auto;
}
</style>
