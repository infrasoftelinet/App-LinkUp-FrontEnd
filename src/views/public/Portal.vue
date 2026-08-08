<template>
  <div
    :class="`grid w-full ${
      isPreview ? 'h-full' : 'body-portal'
    } overflow-auto captivate-portal`"
    :style="{
      backgroundColor: bgColor ?? '#ffffff',
      backgroundImage: bgImage ? `url(${bgImage})` : '',
    }"
  >
    <div class="col-span-12 align-middle m-auto">
      <div class="flex">
        <img
          :src="logo"
          v-if="logo"
          class="m-auto"
          :class="{ 'max-w-sm': !isPreview }"
          :style="{ width: `${logoSize}%` }"
        />
      </div>
      <h1
        class="text-center font-bold text-xl welcome-text mb-5 mt-5"
        v-if="welcomeMessage"
      >
        {{ welcomeMessage }}
      </h1>
      <FormGroup v-for="field in fieldsFormPortal" class="px-5">
        <label
          class="font-bold label-input"
          v-if="getTypeText(field.fieldTypeId, fieldTypes) != FIELD_TYPES.CHECK"
          >{{ field.label }}</label
        >
        <AppInput
          v-if="getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.TEXT"
          type="text"
          :name="field.key ?? field.label"
          v-model="field.value"
          required
          class="mt-1"
        />
        <AppInput
          v-if="
            getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.FULL_NAME
          "
          type="text"
          :name="field.key ?? field.label"
          v-model="field.value"
          class="mt-1"
          required
        />
        <AppInput
          v-if="
            getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.EMAIL
          "
          type="email"
          :name="field.key ?? field.label"
          v-model="field.value"
          class="mt-1"
          required
        />
        <AppInput
          v-if="
            getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.NUMBER
          "
          type="number"
          :name="field.key ?? field.label"
          v-model="field.value"
          class="mt-1"
          required
        />
        <AppInput
          v-if="getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.DATE"
          type="date"
          :name="field.key ?? field.label"
          v-model="field.value"
          class="mt-1"
          required
        />
        <AppSelect
          v-if="
            getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.SELECT
          "
          :name="field.key ?? field.label"
          v-model="field.value"
          class="mt-1"
          required
          :options="
            field.options.map((option) => {
              return {
                text: option.text,
                value: option.text,
              };
            })
          "
        />
        <div
          v-if="
            getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.CHECK
          "
        >
          <AppCheckbox
            v-model="field.value"
            required
            :name="field.key ?? field.label"
          />
          <label class="ml-2">{{ field.label }}</label>
        </div>
        <div
          v-if="
            getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.PHONE
          "
        >
          <div class="grid grid-cols-12">
            <div class="col-span-4 pr-1">
              <AppSelect
                name="phone_code"
                :options="PHONE_CODES"
                v-model="field.code"
                @change="field.value = `(${field.code}) ${field.text}`"
                required
                class="mt-1"
              />
            </div>
            <div class="col-span-8 pl-1">
              <AppInput
                type="number"
                :name="field.key ?? field.label"
                v-model="field.text"
                @change="field.value = `(${field.code}) ${field.text}`"
                required
                class="mt-1"
              />
            </div>
          </div>
        </div>
        <div
          v-if="getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.DNI"
        >
          <div class="grid grid-cols-12">
            <div class="col-span-4 pr-1">
              <AppSelect
                name="dni_code"
                :options="DNI_CODES"
                v-model="field.code"
                @change="field.value = `(${field.code}) ${field.text}`"
                required
                class="mt-1"
              />
            </div>
            <div class="col-span-8 pl-1">
              <AppInput
                type="number"
                :name="field.key ?? field.label"
                v-model="field.text"
                @change="field.value = `${field.code}${field.text}`"
                required
                class="mt-1"
              />
            </div>
          </div>
        </div>
      </FormGroup>
      <div v-if="applyPoliciesPrivacy" class="text-center">
        <AppCheckbox v-model="policiesAcepted" required />
        <a href="#" @click="openModalPolicies"
          >Acepto términos y condiciones.</a
        >
      </div>
      <div class="mt-10 text-center">
        <AppButton
          class="w-auto mb-10"
          :style="{
            backgroundColor: buttonColor,
            borderColor: buttonColor,
            color: buttonTextColor,
            minWidth: '100px',
          }"
          :disabled="
            loading ||
            (applyPoliciesPrivacy && !policiesAcepted) ||
            disabledButtonSubmit
          "
          @click="send"
        >
          <Loader
            :color="buttonTextColor"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loading"
          />
          <template v-else>{{ buttonText }}</template>
        </AppButton>
      </div>
      <div class="text-center" v-if="registerInLoyalty">
        <a href="javascript:void(0)" @click="loginLoyalty"
          >¿Ya estás registrado? Clic aquí</a
        >
      </div>
    </div>
    <Modal
      v-model="showModalPolicies"
      title="Políticas de privacidad"
      size="lg"
      hideCancelBtn
      @ok="
        showModalPolicies = false;
        policiesAcepted = true;
      "
    >
      <PoliciesPrivacy :policies="policiesPrivacy" />
    </Modal>
    <ModalAdvertising
      :file-url="advertisingMedia"
      :button-color="buttonColor"
      :advertising-time="advertisingTime"
      :button-text-color="buttonTextColor"
      :loading="loading"
      :is-preview="isPreview"
      @close="closeModalAdvertising"
      ref="modalAdvertising"
    />
  </div>
</template>
<script lang="ts" setup>
// vue
import { PropType, ref, ComputedRef, computed, watch } from "vue";

// components
import AppButton from "../../components/AppButton.vue";
import FormGroup from "../../components/form/FormGroup.vue";
import AppInput from "../../components/AppInput.vue";
import Loader from "../../components/loader/Loader.vue";
import AppCheckbox from "../../components/AppCheckbox.vue";
import Modal from "../../components/Modal.vue";
import AppSelect from "../../components/AppSelect.vue";
import PoliciesPrivacy from "./policiesPrivacy.vue";
import ModalAdvertising from "../../components/ModalAdvertising.vue";

// hooks
import useFieldTypes from "../../hooks/useFieldTypes";

// types
import { FieldForm, FieldFormPortal } from "../../types/fieldTypes";

// constants
import { FIELD_TYPES } from "../../constants/fieldTypes";
import { PHONE_CODES } from "../../constants/phoneCodes";
import { DNI_CODES } from "../../constants/dniCodes";

// constants
import { FONTS } from "../../constants/fonts";

// helpers
import { getTypeText } from "../../helpers/fieldTypes";

const emit = defineEmits(["submit", "login-loyalty", "close-modal-advertising"]);

const props = defineProps({
  logo: {
    type: String,
    required: true,
  },
  logoSize: {
    type: Number,
    default: 100,
  },
  welcomeMessage: {
    type: String,
  },
  textColor: {
    type: String,
    default: "#000000",
  },
  buttonColor: {
    type: String,
    required: true,
  },
  buttonTextColor: {
    type: String,
    required: true,
  },
  bgColor: {
    type: String as PropType<string | null>,
    default: "#ffffff",
  },
  bgImage: {
    type: String as PropType<string | null>,
    default: null,
  },
  fields: {
    type: Array as PropType<FieldForm[]>,
    default: () => [],
  },
  applyPoliciesPrivacy: {
    type: Boolean,
    default: false,
  },
  policiesPrivacy: {
    type: String,
    default: "",
  },
  isPreview: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  disabledButtonSubmit: {
    type: Boolean,
    default: false,
  },
  buttonText: {
    type: String,
    required: true,
  },
  registerInLoyalty: {
    type: Boolean,
    default: false,
  },
  fontType: {
    type: Number as PropType<number>,
    default: 2,
  },
  useAds: {
    type: Boolean,
    default: false,
  },
  advertisingMedia: {
    type: String as PropType<string | null>,
    default: "",
  },
  advertisingTime: {
    type: Number,
    default: 0,
  },
});

const modalAdvertising = ref<InstanceType<typeof ModalAdvertising> | null>(
  null
);

const { getFieldTypes, fieldTypes } = useFieldTypes();
getFieldTypes();

// @ts-ignore
const fontSelected = ref(FONTS[props.fontType]);

if (props.fontType == 0) {
  fontSelected.value = FONTS[2];
}

const fieldsFormPortal: ComputedRef<FieldFormPortal[]> = computed(() => {
  if (props.fields.length > 0) {
    return props.fields.map((f) => {
      return {
        ...f,
        value: "",
      };
    });
  }
  return [];
});
const policiesAcepted = ref(false);
const showModalPolicies = ref(false);

const openModalPolicies = () => {
  showModalPolicies.value = true;
};

const send = () => {
  if (!props.isPreview) {
    emit("submit", fieldsFormPortal.value);
  }
};

const closeModalAdvertising = () => {
  emit("close-modal-advertising", fieldsFormPortal.value);
}

const loginLoyalty = () => {
  if (props.loading) {
    return;
  }
  emit("login-loyalty");
};

const watchAdvertising = () => {
  modalAdvertising.value?.openAuthModal();
};

defineExpose({ send, watchAdvertising });

watch(
  () => props.fontType,
  (newVal) => {
    if (newVal > 0) {
      // @ts-ignore
      fontSelected.value = FONTS[newVal];
    }
  }
);
</script>
<style scoped>
.captivate-portal {
  font-family: v-bind(fontSelected) !important;
}

.welcome-text,
label,
a {
  color: v-bind(textColor);
}

a {
  text-decoration-line: underline;
  margin-left: 5px;
  font-weight: 500;
}

.label-input {
  font-size: 16px;
}
</style>
