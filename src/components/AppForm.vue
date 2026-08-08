<template>
  <form @submit.prevent="handleSubmit">
    <slot />
    <slot name="button-submit">
      <div
        class="intro-x mt-5 xl:mt-8 text-center xl:text-left"
        v-show="!hideButtonSubmit"
      >
        <AppButton
          color="primary"
          size="md"
          type="submit"
          class="w-32"
          :disabled="loading"
        >
          <Loader
            color="white"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loading"
          />
          <template v-if="!loading">{{ props.textButtonSubmit }}</template>
        </AppButton>
      </div>
    </slot>
  </form>
</template>
<script lang="ts" setup>
import { Validation } from "@vuelidate/core";
import { PropType, ref } from "vue";

// components
import AppButton from "./AppButton.vue";
import Loader from "./loader/Loader.vue";

const props = defineProps({
  textButtonSubmit: {
    type: String,
    default: "Enviar",
  },
  validation: {
    type: Object as PropType<Validation>,
  },
  onSubmit: {
    type: Function,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  hideButtonSubmit: {
    type: Boolean,
    default: false,
  },
});

const hasErrors = ref(false);

const handleSubmit = async () => {
  if (props.validation) {
    await props.validation.$touch();
    hasErrors.value = props.validation.$error;
  }
  if (!hasErrors.value) {
    props.onSubmit();
  }
};

defineExpose({
  handleSubmit,
});
</script>
