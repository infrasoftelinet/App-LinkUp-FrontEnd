<template>
  <button
    class="btn"
    :class="{
      'btn-primary': !outline && color == APP_CLASS_COLORS.primary,
      'btn-success': !outline && color == APP_CLASS_COLORS.success,
      'btn-danger': !outline && color == APP_CLASS_COLORS.danger,
      'btn-default': !outline && color == APP_CLASS_COLORS.default,
      'btn-secondary': !outline && color == APP_CLASS_COLORS.secondary,
      'btn-warning': !outline && color == APP_CLASS_COLORS.warning,
      'btn-dark': !outline && color == APP_CLASS_COLORS.dark,
      'btn-outline-primary': outline && color == APP_CLASS_COLORS.primary,
      'btn-outline-success': outline && color == APP_CLASS_COLORS.success,
      'btn-outline-danger': outline && color == APP_CLASS_COLORS.danger,
      'btn-outline-default': outline && color == APP_CLASS_COLORS.default,
      'btn-outline-secondary': outline && color == APP_CLASS_COLORS.secondary,
      'btn-outline-warning': outline && color == APP_CLASS_COLORS.warning,
      'btn-outline-dark': outline && color == APP_CLASS_COLORS.dark,
      'btn-sm': props.size == 'sm',
      'btn-md': props.size == 'md',
      'btn-lg': props.size == 'lg',
    }"
    :disabled="disabled"
    :type="type"
  >
    <slot />
  </button>
</template>
<script lang="ts" setup>
// vue
import { PropType } from "vue";

// constants
import { APP_CLASS_COLORS } from '../constants/appColorsClass'

// types
import { ColorPropOptions } from '../types/globalTypes'

const props = defineProps({
  color: {
    type: String as PropType<ColorPropOptions>,
    default: "primary",
  },
  type: {
    type: String as PropType<"button" | "submit" | "reset">,
    default: "button",
    validator: (value: string) => {
      return ["button", "submit", "reset"].includes(value);
    },
  },
  size: {
    type: String as PropType<"sm" | "md" | "lg">,
    default: "md",
  },
  disabled: {
    type: Boolean,
    default: false
  },
  outline: {
    type: Boolean,
    default: false
  }
});
</script>
