<template>
  <div class="flex">
    <div class="content" style="border-radius: 0px; padding: 0px;">
      <div class="grid grid-cols-1 intro-x h-full">
          <router-view />
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
// vue
import { onMounted } from "vue";

onMounted(() => {
  const body = document.body;
  body.style.padding = "0px";
});
</script>
