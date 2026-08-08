<template>
  <select
    :id="id"
    :name="name"
    :class="`form-control ${error ? 'border-danger' : ''}`"
    :value="modelValue"
    :required="required"
    :disabled="disabled"
    @input="(event) => $emit('update:modelValue', (event.target as HTMLInputElement).value)"
  >
    <option v-if="showEmptyText" value="" :disabled="!emptySelected" selected>{{ emptyText }}</option>
    <option v-for="op in options" :value="op.value" :selected="op.selected" >
      {{ op.text }}
    </option>
  </select>
</template>
<script lang="ts" setup>
// vue
import { PropType } from "vue";

// types
import { SelectOptionsProp } from "../types/propsInputTypes";

defineProps({
  modelValue: {
    type: [String, Number, Array, Object] as PropType<any>,
    default: "",
  },
  id: {
    type: String,
  },
  name: {
    type: String,
  },
  options: {
    type: Array as PropType<SelectOptionsProp>,
    default: () => [],
  },
  emptyText: {
    type: String,
    default: "Seleccione una opción...",
  },
  emptySelected: {
    type: Boolean,
    default: false
  },
  required: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  error: {
    type: Boolean,
  },
  showEmptyText: {
    type: Boolean,
    default: true
  }
});
</script>
