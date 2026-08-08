<template>
  <input
    :type="props.type"
    :class="`${type != 'radio' ? 'form-control' : ''} ${props.error ? 'border-danger' : ''}`"
    :placeholder="props.placeholder"
    :required="required"
    :value="type != 'radio' ? modelValue : value"
    :checked="type == 'radio' ? value == modelValue : false"
    :id="props.id"
    :name="props.name"
    :maxlength="props.maxlength"
    :minlength="props.minlength"
    @input="(event) => $emit('update:modelValue', (event.target as HTMLInputElement).value)"
  />
</template>
<script lang="ts" setup>
import { PropType } from 'vue';

const props = defineProps({
  modelValue: {
    type: [String, Number, Array, Object] as PropType<any>,
    default: ''
  },
  value: {
    type: [String, Number, Array, Object],
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  required: {
    type: Boolean,
    default: false
  },
  id: {
    type: String,
  },
  name: {
    type: String,
  },
  error: {
    type: Boolean,
  },
  maxlength: {
    type: Number,
  },
  minlength: {
    type: Number,
  }
})
</script>

