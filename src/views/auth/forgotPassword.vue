<template>
  <div class="h-screen xl:h-auto flex py-5 xl:py-0 my-10 xl:my-0">
    <div
      class="my-auto mx-auto xl:ml-20 bg-white dark:bg-darkmode-600 xl:bg-transparent px-5 sm:px-8 py-8 xl:p-0 rounded-md shadow-md xl:shadow-none w-full sm:w-3/4 lg:w-1/2 xl:w-2/3"
    >
      <h2
        class="intro-x font-bold text-2xl xl:text-3xl text-center xl:text-left"
      >
        Recuperación de contraseña
      </h2>
      <div class="intro-x mt-2 text-slate-400 xl:hidden text-center">
        Administración de la red WiFi.
      </div>
      <AppForm
        :onSubmit="forgotPassword"
        text-button-submit="Enviar"
        :loading="loading"
      >
        <div class="intro-x mt-8">
          <FormGroup :error="hasError ? errorMessage : ''">
            <AppInput
              type="email"
              required
              name="email"
              placeholder="Ingrese su correo electrónico"
              class="intro-x form-control py-3 px-4 block mt-1 mb-1"
              v-model="email"
              :error="hasError"
            />
          </FormGroup>
        </div>
        <div
          class="intro-x flex text-slate-600 dark:text-slate-500 text-xs sm:text-sm mt-4"
        >
          <router-link :to="{ name: 'auth.login' }" class="font-bold"
            >Regresar al inicio de sesión</router-link
          >
        </div>
      </AppForm>
      <div
        class="intro-x mt-10 xl:mt-24 text-slate-600 dark:text-slate-500 text-center xl:text-left"
      >
        @ {{ dateHelpers.currentDate().year() }} Linkup, todos los derechos
        reservados.
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
// vue
import { ref, Ref } from "vue";
import { useRouter } from "vue-router";

// components
import AppInput from "../../components/AppInput.vue";
import AppForm from "../../components/AppForm.vue";
import FormGroup from "../../components/form/FormGroup.vue";

// services
import authServices from "../../services/authServices";

// helpers
import dateHelpers from "../../helpers/dateHelpers";
import validateEmail from "../../helpers/validateEmail";
import notifications from "../../utils/notificationsUtils";

const email: Ref<string> = ref("");
const loading = ref(false);
const hasError = ref(false);
const errorMessage = ref("");
const router = useRouter();

const clearErrors = () => {
  hasError.value = false;
  errorMessage.value = "";
};

const forgotPassword = () => {
  console.log(email.value);
  clearErrors();
  if (!validateEmail(email.value)) {
    hasError.value = true;
    errorMessage.value = "El correo electrónico no es válido";
    return;
  }
  console.log("suibmit >> ", email.value);

  try {
    loading.value = true;
    authServices
      .forgotPassword(email.value)
      .then(async () => {
        await notifications.confirm(
          "Se ha enviado un correo electrónico una contraseña temporal, luego de ingresar debe modificar su contraseña para poder continuar.", 
          "OK",
          false,
          "",
          "success"
        );
        router.push({
          name: "auth.login",
        });
      })
      .catch(() => {
        notifications.error(
          "Ocurrió un error al validar el correo electrónico. Por favor, verifique e intente de nuevo."
        );
      })
      .finally(() => {
        loading.value = false;
      });
  } catch {
    loading.value = false;
  }
};
</script>
