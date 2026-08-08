<template>
  <div
    class="grid w-full overflow-auto body-portal"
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
          :class="{ 'max-w-sm': false }"
          :style="{ width: `${logoSize}%` }"
        />
      </div>
      <h1
        class="text-center font-bold text-xl welcome-text mb-5 mt-5"
        v-if="welcomeMessage"
      >
        {{ welcomeMessage }}
      </h1>
      <FormGroup class="px-5">
        <label class="font-bold label-input">{{
          labelLoginInputLoyalty
        }}</label>
        <div class="grid grid-cols-12">
          <div class="col-span-4 pr-1">
            <AppSelect
              name="dni_code"
              :options="DNI_CODES"
              v-model="loginCode"
              required
              class="mt-1"
            />
          </div>
          <div class="col-span-8 pl-1">
            <AppInput
              type="number"
              v-model="loginValue"
              required
              class="mt-1"
            />
          </div>
        </div>
      </FormGroup>
      <div class="mt-10 text-center">
        <AppButton
          class="w-auto mb-10"
          :style="{
            backgroundColor: buttonColor,
            borderColor: buttonColor,
            color: buttonTextColor,
            minWidth: '100px',
          }"
          :disabled="loading"
          @click="send"
        >
          <Loader
            :color="buttonTextColor"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loading"
          />
          <template v-else>Ingresar</template>
        </AppButton>
      </div>
      <div class="text-center">
        <a href="javascript:void(0)" @click="register">¿No estás registrado? Clic aquí</a>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// vue
import { PropType, onMounted, Ref, ref, watch } from "vue";

// components
import AppButton from "../../components/AppButton.vue";
import FormGroup from "../../components/form/FormGroup.vue";
import AppInput from "../../components/AppInput.vue";
import Loader from "../../components/loader/Loader.vue";
import AppSelect from "../../components/AppSelect.vue";

// services
import loyaltyIntegrationService from "../../services/loyaltyIntegrationService";

// types
import { FieldForm } from "../../types/fieldTypes";

// constants
import { DNI_CODES } from "../../constants/dniCodes";

// helpers
import { getLabelLoginInput } from "../../helpers/loyaltyIntegration";
import notifications from "../../utils/notificationsUtils";

const emit = defineEmits(["register", "login-success", "user-not-regitered"]);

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
  applyPoliciesPrivacy: {
    type: Boolean,
    default: false,
  },
  fields: {
    type: Array as PropType<FieldForm[]>,
    default: () => [],
  },
  macAddress: {
    type: String,
    required: true,
  },
});

const loginCode = ref("");
const loginValue = ref("");
const labelLoginInputLoyalty = ref("");
const loading = ref(false);

const validateForm = () => {
  if (!loginCode.value) {
    notifications.error(`Debe ingresar: ${labelLoginInputLoyalty.value}`);
    return false;
  }
  if (!loginValue.value) {
    notifications.error(`Debe ingresar: ${labelLoginInputLoyalty.value}`);
    return false;
  }
  return true;
};

const login = async (dni: string) => {
  loading.value = true;
  try {
    const result = await loyaltyIntegrationService.searchMember(
      props.macAddress,
      dni
    );
    if (result.data.data.userExist) {
      emit("login-success");
    } else {
      notifications.error(`Cinéfilo, tu usuario no está registrado. Te invitamos a completar tu registro.`);
      emit("user-not-regitered");
    }
  } catch {
    notifications.error("Error al buscar el usuario.");
  }
  loading.value = false;
};

const register = () => {
  if (loading.value) return;
  emit("register");
};

const send = () => {
  if (!validateForm()) return;
  const dni = `${loginCode.value
    .trim()
    .replace("-", "")}${loginValue.value.trim()}`;
  login(dni);
};

onMounted(() => {
  labelLoginInputLoyalty.value = getLabelLoginInput(props.fields);
});
</script>

<style scoped>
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
