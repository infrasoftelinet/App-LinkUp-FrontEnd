<template>
  <img :alt="alt" src="/images/logo-linkup.png" :width="width" />
</template>
<script lang="ts" setup>
defineProps({
  alt: {
    type: String, 
    default: 'Logo App'
  },
  width: {
    type: Number
  }
})
</script>
