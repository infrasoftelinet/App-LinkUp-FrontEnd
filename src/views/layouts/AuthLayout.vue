<template>
  <div class="container sm:px-10">
    <div class="block xl:grid grid-cols-2 gap-4">
      <!-- BEGIN: Login Info -->
      <div class="hidden xl:flex flex-col min-h-screen">
        <div class="my-auto">
          <img
            alt="LinkUp App"
            class="-intro-x w-10/12 -mt-16"
            src="/images/Lgo-LINKUP.png"
          />
        </div>
      </div>
      <router-view/>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { onMounted } from "vue";

onMounted(() => {
  const body = document.body;
  body.removeAttribute("class");
  body.setAttribute("class", "login");
});
</script>
