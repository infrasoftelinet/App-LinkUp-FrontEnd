<template>
  <MobileMenu />
  <div class="flex md:mt-4">
    <SidebarMenu />
    <div class="content">
      <TopBar />
      <div class="grid grid-cols-12 gap-6 intro-x">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from "vue";
import MobileMenu from "./MobileMenu.vue";
import SidebarMenu from "./SidebarMenu.vue";
import TopBar from "./TopBar.vue";

onMounted(() => {
  const body = document.body;
  body.classList.remove('login')
  body.classList.add('py-5')
});
</script>
