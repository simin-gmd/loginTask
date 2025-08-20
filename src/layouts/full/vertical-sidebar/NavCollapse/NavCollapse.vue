<template>
  <v-list-group no-action>
    <template v-slot:activator="{ props }">
      <v-list-item
        v-bind="props"
        :value="item.title"
        rounded
        class="mb-1"
        color="secondary"
      >
        <!---Icon  -->
        <template v-slot:prepend>
          <Icon
            :item="item.icon"
            :level="level"
          />
        </template>
        <!---Title  -->
        <v-list-item-title class="mr-auto">{{ item.title }}</v-list-item-title>
        <!---If Caption-->
        <v-list-item-subtitle
          v-if="item.subCaption"
          class="text-caption mt-n1 hide-menu"
        >
          {{ item.subCaption }}
        </v-list-item-subtitle>
      </v-list-item>
    </template>
    <!-- ---------------------------------------------- -->
    <!---Sub Item-->
    <!-- ---------------------------------------------- -->
    <template
      v-for="(subitem, i) in item.children"
      :key="i"
    >
      <NavCollapse
        :item="subitem"
        v-if="subitem.children"
        :level="props.level + 1"
      />
    </template>
  </v-list-group>
</template>

<script setup>
import Icon from '../IconSet.vue';

const props = defineProps({ item: Object, level: Number });
</script>
