<template>
  <input
    type="checkbox"
    class="form-check-input border"
    :required="required"
    :id="props.id"
    :name="name"
    :checked="modelValue"
    @input="handleChange"
  />
</template>
<script lang="ts" setup>
import { PropType } from "vue";

const emit = defineEmits(["update:modelValue", "change"]);
const props = defineProps({
  modelValue: {
    type: [String, Number, Boolean] as PropType<any>,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  id: {
    type: String,
  },
  error: {
    type: String,
  },
  name: {
    type: String,
  },
  activeColor: {
    type: String,
    default: "#aecb5f",
  },
  inactiveColor: {
    type: String,
    default: "#ffffff",
  },
});

const handleChange = (event: Event) => {
  const target: HTMLInputElement = event.target as HTMLInputElement;
  emit("update:modelValue", target.checked);
  emit("change", target.checked);
};
</script>

<style scoped>
.form-switch .form-check-input:checked {
  background-color: v-bind(activeColor);
  border-color: v-bind(activeColor);
}
</style>
