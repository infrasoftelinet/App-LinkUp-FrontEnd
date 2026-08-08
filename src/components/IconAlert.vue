<template>
  <div class="cursor-pointer tooltip" v-tippy="message">
    <Icon name="alert-circle" />
  </div>
</template>
<script lang="ts" setup>
//  components
import Icon from "./Icon.vue";

defineProps({
  message: {
    type: String,
    required: true,
  },
});
</script>
