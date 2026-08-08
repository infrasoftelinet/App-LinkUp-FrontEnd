<template>
  <div class="h-screen xl:h-auto flex py-5 xl:py-0 my-10 xl:my-0">
    <div
      class="my-auto mx-auto xl:ml-20 bg-white dark:bg-darkmode-600 xl:bg-transparent px-5 sm:px-8 py-8 xl:p-0 rounded-md shadow-md xl:shadow-none w-full sm:w-3/4 lg:w-1/2 xl:w-2/3"
    >
      <h2
        class="intro-x font-bold text-2xl xl:text-3xl text-center xl:text-left"
      >
        Conecta, Conoce y Transforma
      </h2>
      <div class="intro-x mt-2 text-slate-400 xl:hidden text-center">
        Recuperación de contraseña.
      </div>
      <AppForm :onSubmit="login" text-button-submit="Iniciar sesión" :loading="loading">
        <div class="intro-x mt-8">
          <FormGroup
            :error="$v.email.$error ? String($v.email.$errors[0].$message) : ''"
          >
            <AppInput
              type="email"
              required
              name="email"
              placeholder="Ingrese su correo electrónico"
              class="intro-x form-control py-3 px-4 block mt-1 mb-1"
              v-model="loginForm.email"
              :error="$v.email.$error"
            />
          </FormGroup>
          <FormGroup
            :error="
              $v.password.$error ? String($v.password.$errors[0].$message) : ''
            "
          >
            <AppInput
              v-model="loginForm.password"
              type="password"
              name="password"
              required
              placeholder="Ingrese su contraseña de acceso"
              :error="$v.password.$error"
              class="intro-x form-control py-3 px-4 block mt-1 mb-1"
              id="password"
            />
            <div class="absolute right-2 bottom-3 cursor-pointer z-50" @click="handleShowPassword">
              <Icon
                name="eye"
                :width="24"
                :height="24"
                v-if="!showPassword"
              />
              <Icon
                name="eye-off"
                :width="24"
                :height="24"
                v-else
              />
            </div>
          </FormGroup>
        </div>
        <div
          class="intro-x flex text-slate-600 dark:text-slate-500 text-xs sm:text-sm mt-4"
        >
          <div class="flex items-center mr-auto">
            <AppCheckbox id="remember-me" name="remember" />
            <label class="cursor-pointer select-none ml-2" for="remember-me"
              >Recuerdame</label
            >
          </div>
          <router-link :to="{ name: 'auth.forgot-password' }">¿Olvidaste tu contraseña? </router-link>
        </div>
      </AppForm>
      <div
        class="intro-x mt-10 xl:mt-24 text-slate-600 dark:text-slate-500 text-center xl:text-left"
      >
        @ {{  dateHelpers.currentDate().year() }} Linkup, todos los derechos reservados.
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";

// components
import AppInput from "../../components/AppInput.vue";
import AppCheckbox from "../../components/AppCheckbox.vue";
import AppForm from "../../components/AppForm.vue";
import FormGroup from "../../components/form/FormGroup.vue";
import Icon from "../../components/Icon.vue";

// types
import { LoginForm } from "../../types/auth/loginTypes";

// validations
import LoginValidations from "../../validations/auth/loginValidations";

// services
import authServices from "../../services/authServices";

// utils
import Notification from "../../utils/notificationsUtils";

// store
import useAuthStore from "../../stores/authStore";

// helpers
import dateHelpers from "../../helpers/dateHelpers"

const router = useRouter();
const { setLoginInfo } = useAuthStore();

const loginForm: LoginForm = reactive({
  email: "",
  password: "",
  remember: false,
});
const showPassword = ref(false);

const $v = LoginValidations(loginForm);

const loading = ref(false);

const login = async () => {
  //  TODO: Send Info To API and do login
  loading.value = true;

  try {
    const response = await authServices.login({
      email: loginForm.email,
      password: loginForm.password,
    });
    Notification.success("Acceso completado.");
    const userLogin = response.data.data;
    await setLoginInfo(userLogin);
    router.push({
      name: "dashboard",
    });
  } catch (error) {
    Notification.error("Credenciales Inválidas.");
  }
  loading.value = false;
};

const handleShowPassword = () => {
  showPassword.value = !showPassword.value;

  if (showPassword.value) {
    document.getElementById("password")?.setAttribute("type", "text");
  } else {
    document.getElementById("password")?.setAttribute("type", "password");
  }
}
</script>
