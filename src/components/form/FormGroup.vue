<template>
  <div class="mb-3">
    <label class="font-medium" v-if="props.label"
      >{{ props.label }}
      <strong class="text-danger" v-if="required">*</strong></label
    >
    <slot name="append-label" />
    <slot />
    <label class="text-danger ml-2 mt-2 mb-2" v-if="error">
      {{ error }}
    </label>
  </div>
</template>
<script lang="ts" setup>
const props = defineProps({
  label: {
    type: String,
  },
  error: {
    type: String,
  },
  required: {
    type: Boolean,
    default: false,
  },
});
</script>
