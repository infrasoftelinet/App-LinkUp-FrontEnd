<template>
  <div
    :id="idModal"
    class="modal overflow-auto"
    tabindex="-1"
    aria-hidden="true"
  >
    <div
      class="modal-dialog"
      :class="{
        'modal-sm': size == 'sm',
        'modal-lg': size == 'lg',
        'modal-xl': size == 'xl',
        'modal-xxl': size == 'xxl',
      }"
      v-if="modelValue"
    >
      <div class="modal-content">
        <div class="modal-header">
          <slot name="header">
            <h2 class="font-medium text-base mr-auto">{{ title }}</h2>
            <a
              data-tw-dismiss="modal"
              href="javascript:void(0)"
              ref="buttonClose"
            >
              <Icon name="x" class-icon="w-8 h-8 text-slate-400" />
            </a>
          </slot>
        </div>
        <div class="modal-body p-5">
          <slot />
        </div>
        <div class="modal-footer" v-if="!hideFooter">
          <slot name="footer">
            <AppButton
              type="button"
              data-tw-dismiss="modal"
              color="secondary"
              outline
              class="w-24 mx-1"
              :disabled="loading"
              v-if="!hideCancelBtn"
            >
              Cerrar
            </AppButton>
            <AppButton
              type="button"
              class="w-24 mx-1"
              @click="$emit('ok')"
              :disabled="loading"
              v-if="!hideOkBtn"
            >
              <Loader
                color="white"
                type="bars"
                :size="20"
                classIcon="mr-2"
                v-if="loading"
              />
              <template v-if="!loading">{{ okBtnText }}</template>
            </AppButton>
          </slot>
        </div>
        <!-- END: Modal Footer -->
      </div>
    </div>
  </div>
  <a
    href="javascript:;"
    ref="buttonOpen"
    data-tw-toggle="modal"
    :data-tw-target="`#${idModal}`"
    style="display: none"
  >
    Show Modal
  </a>
</template>
<script lang="ts" setup>
// vue
import { PropType, watch, ref, Ref, onMounted } from "vue";

// components
import Icon from "./Icon.vue";
import AppButton from "./AppButton.vue";
import Loader from "./loader/Loader.vue";

// helpers
import { generateRandomString } from "../helpers/functions";

const emit = defineEmits(["update:modelValue", "ok", "hide"]);
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
  },
  size: {
    type: String as PropType<"sm" | "md" | "lg" | "xl" | "xxl">,
    default: "md",
  },
  loading: {
    type: Boolean,
    defaul: false,
  },
  hideFooter: {
    type: Boolean,
    default: false,
  },
  hideCancelBtn: {
    type: Boolean,
    default: false,
  },
  hideOkBtn: {
    type: Boolean,
    default: false,
  },
  okBtnText: {
    type: String,
    default: "OK"
  }
});

const buttonOpen: Ref<HTMLElement | null> = ref(null);
const buttonClose: Ref<HTMLElement | null> = ref(null);
const idModal = generateRandomString(10);

const open = () => {
  buttonOpen.value?.click();
};

const close = () => {
  emit("update:modelValue", false);
  emit("hide");
};

watch(
  () => props.modelValue,
  (value) => {
    if (value) {
      open();
    } else {
      buttonClose.value?.click();
    }
  }
);

onMounted(() => {
  const myModalEl = document.getElementById(idModal);
  if (myModalEl) {
    myModalEl.addEventListener("hidden.tw.modal", function () {
      close();
    });
  }
});
</script>
