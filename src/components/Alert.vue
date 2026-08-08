<template>
  <div
    class="alert alert-dismissible show flex"
    :class="{
      'alert-primary': color == APP_CLASS_COLORS.primary,
      'alert-secondary': color == APP_CLASS_COLORS.secondary,
      'alert-success': color == APP_CLASS_COLORS.success,
      'alert-warning': color == APP_CLASS_COLORS.warning,
      'alert-pending': color == APP_CLASS_COLORS.pending,
      'alert-danger': color == APP_CLASS_COLORS.danger,
      'alert-dark': color == APP_CLASS_COLORS.dark,
    }"
    role="alert"
  >
    <slot/>
    <button
      type="button"
      class="btn-close text-white"
      data-tw-dismiss="alert"
      aria-label="Close"
      v-if="dismissible"
    >
      <Icon name="x" />
    </button>
  </div>
</template>
<script lang="ts" setup>
// vue
import { PropType } from "vue";

// components
import Icon from "./Icon.vue";   

// constants
import { APP_CLASS_COLORS } from '../constants/appColorsClass'

// types
import { ColorPropOptions } from '../types/globalTypes'

defineProps({
  color: {
    type: String as PropType<ColorPropOptions>,
    default: "primary",
  },
  dismissible: {
    type: Boolean,
    default: false
  }
})
</script>