<template>
  <div class="mt-1 relative rounded-md shadow-sm" @click="handleClick">
    <input
      type="file"
      ref="inputFile"
      class="hidden"
      @change="handleImage"
      :accept="accept"
    />
    <input
      type="text"
      class="form-control"
      :class="`${error ? 'border-danger' : ''}`"
      :placeholder="filename"
      ref="inputName"
    />
    <div class="absolute inset-y-0 right-0 flex items-center">
      <button
        type="button"
        class="btn bg-secondary rounded-tl-none rounded-none"
        ref="button"
      >
        <Icon name="paperclip" :width="16" :height="16" class-icon="mr-1" />
        Cambiar
      </button>
    </div>
  </div>
</template>
<script lang="ts" setup>
// vue
import { PropType, ref, Ref } from "vue";

// components
import Icon from "./Icon.vue";

// helpers
import { readAsDataURL } from "../helpers/readerFile";

const emit = defineEmits(['update:modelValue', 'change'])

const props = defineProps({
  modelValue: {
    type: [String, Number, Array, Object] as PropType<any>,
    default: ''
  },
  accept: {
    type: String,
  },
  error: {
    type: Boolean,
    default: false,
  },
  base64: {
    type: Boolean,
    default: false
  }
});

const filename = ref("Selecciona un Archivo");
const inputFile: Ref<any> = ref(null)
const button: Ref<any> = ref(null)
const inputName: Ref<any> = ref(null)

const handleClick = () => {
  inputFile.value.click()
  setTimeout(() => {
    button.value.blur()
    inputName.value.blur()
  }, 300)
};

const handleImage = async (event: Event) => {
  const files = (event.target as HTMLInputElement).files;
  if (files && files.length > 0) {
    const file = files[0];
    const base64Image = await readAsDataURL(file);
    filename.value = file.name
    if (props.base64) {
      emit('update:modelValue', base64Image)
      emit('change', base64Image)
    } else {
      emit('update:modelValue', file)
      emit('change', file)
    }
  }
};
</script>
