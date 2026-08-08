<template>
  <img :alt="textAlt" :src="image" />
</template>
<script lang="ts" setup>
defineProps({
  image: {
    type: String,
    required: true
  },
  textAlt: {
    type: String,
    required: true
  }
})
</script>