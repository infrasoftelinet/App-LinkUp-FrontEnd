<template>
  <div class="flex">
    <div class="m-auto">
      <div class="w-[400px] bg-black h-5 rounded-t-full"></div>
      <div class="w-[400px] bg-slate-50 h-[800px]">
        <slot />
      </div>
      <div class="w-[200px] bg-black h-5 rounded-bl-full inline-block"></div>
      <div class="w-[200px] bg-black h-5 rounded-br-full inline-block"></div>
    </div>
  </div>
</template>
<script lang="ts" setup>

</script>
