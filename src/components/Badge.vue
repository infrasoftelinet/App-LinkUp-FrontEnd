<template>
  <div
    class="py-1 px-2 report-box__indicator text-xs text-white font-medium"
    :class="{
      'bg-primary': color == APP_CLASS_COLORS.primary,
      'bg-success': color == APP_CLASS_COLORS.success,
      'bg-danger': color == APP_CLASS_COLORS.danger,
      'bg-default': color == APP_CLASS_COLORS.default,
      'bg-secondary': color == APP_CLASS_COLORS.secondary,
      'bg-warning': color == APP_CLASS_COLORS.warning,
    }"
    :title="title"
  >
    <slot/>
  </div>
</template>
<script lang="ts" setup>
// vue
import { PropType } from "vue";

// types
import { ColorPropOptions } from "../types/globalTypes";

// constants
import { APP_CLASS_COLORS } from '../constants/appColorsClass'

const props = defineProps({
  color: {
    type: String as PropType<ColorPropOptions>,
    default: "primary",
  },
  title: {
    type: String
  }
});

</script>
