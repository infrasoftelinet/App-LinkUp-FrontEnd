<template>
  <div class="intro-x dropdown w-8 h-8">
    <div
      class="dropdown-toggle w-8 h-8 rounded-full overflow-hidden shadow-lg image-fit zoom-in"
      role="button"
      aria-expanded="false"
      data-tw-toggle="dropdown"
      ref="menu"
    >
      <ImageProfileUser
        :text-alt="`${userInfo.name} ${userInfo.lastName}`"
        :image="
          userInfo.image.url ? createUrlImage(userInfo.image.url) : imageDefault
        "
      />
    </div>
    <div class="dropdown-menu w-56">
      <ul class="dropdown-content bg-primary text-white">
        <li class="p-2">
          <div class="font-medium">
            {{ userInfo.name }} {{ userInfo.lastName }}
          </div>
          <div class="text-xs text-white/70 mt-0.5 dark:text-slate-500">
            {{ userInfo.rol }}
          </div>
        </li>
        <li>
          <hr class="dropdown-divider border-white/[0.08]" />
        </li>
        <li>
          <a
            href="javascript:void(0)"
            class="dropdown-item hover:bg-white/5"
            @click="handleProfile"
          >
            <Icon name="user" class-icon="lucide lucide-user w-4 h-4 mr-2" />
            Perfil
          </a>
        </li>
        <li>
          <hr class="dropdown-divider border-white/[0.08]" />
        </li>
        <li class="dropdown-toggle">
          <a
            href="javascript:void(0)"
            @click="logout"
            class="dropdown-item hover:bg-white/5"
            data-tw-toggle="dropdown"
          >
            <Icon
              name="toggle-right"
              class-icon="lucide lucide-toggle-right w-4 h-4 mr-2"
            />
            Cerrar Sesión
          </a>
        </li>
      </ul>
    </div>
  </div>
  <Modal
    v-model="showModal"
    :title="titleModal"
    size="xl"
    @ok="formUser.submit()"
    @hide="hideModal"
    :loading="saving"
  >
    <FormUser
      ref="formUser"
      v-if="showModal"
      :user="userEdit"
      edit-profile
      action-form="edit"
      @saving="(v: boolean) => saving = v"
      @save-success="saveSuccessUser"
    />
  </Modal>
</template>
<script lang="ts" setup>
// vue
import { ref, Ref, onMounted } from "vue";

// vue-router
import { useRouter } from "vue-router";

// components
import ImageProfileUser from "../../components/ImageProfileUser.vue";
import Icon from "../../components/Icon.vue";
import FormUser from "../admin/users/FormUser.vue";
import Modal from "../../components/Modal.vue";

// hooks
import useUser from "../../hooks/useUser";

// types
import { User } from "../../types/userTypes";

// store
import useAuthStore from "../../stores/authStore";

// constants
import { imageDefault } from "../../constants/profileImage";
import rolesUser from "../../constants/rolesUser";

// helpers
import { createUrlImage } from "../../helpers/image";
import notifications from "../../utils/notificationsUtils";
import { getLabelRole } from "../../helpers/role";

const router = useRouter();
const { logoutAuth, userLogged, setUserLogged } = useAuthStore();

const menu: Ref<HTMLElement | null> = ref(null);
const { user, getUser } = useUser();
const showModal = ref(false);
const saving = ref(false);
const titleModal = ref("Actualizar perfil");
const formUser = ref();
const userEdit: Ref<User> = ref({
  email: "",
  id: 0,
  lastName: "",
  firstName: "",
  profileImage: "",
  role: {
    id: 0,
    name: "",
  },
  token: "",
  company: undefined,
  isActive: true,
  passwordChangeRequired: false,
});

const userInfo = ref({
  image: {
    url: userLogged?.profileImage,
  },
  name: userLogged?.firstName,
  lastName: userLogged?.lastName,
  rol: getLabelRole(userLogged?.role?.id ?? 0),
});

const logout = () => {
  menu.value?.click();
  logoutAuth();
  router.push({
    name: "auth.login",
  });
};

const hideModal = () => {
  location.reload();
};

const handleProfile = () => {
  userEdit.value.firstName = userLogged?.firstName ?? "";
  userEdit.value.lastName = userLogged?.lastName ?? "";
  userEdit.value.profileImage = userLogged?.profileImage ?? "";
  userEdit.value.role = userLogged?.role ?? null;
  userEdit.value.id = userLogged?.id ?? 0;
  userEdit.value.company = user.value?.company;
  userEdit.value.email = userLogged?.email ?? "";
  userEdit.value.isActive = true;
  userEdit.value.passwordChangeRequired = false;
  showModal.value = true;
};

const saveSuccessUser = (user: User) => {
  setUserLogged(user, String(userLogged?.token));

  setTimeout(() => {
    hideModal();
  }, 200);
};

onMounted(async () => {
  if (userLogged && userLogged?.role?.id != rolesUser.ADMIN_ROL.id) {
    await getUser(userLogged?.id);

    if (userLogged?.passwordChangeRequired) {
      await notifications.confirm(
        "Debe cambiar su contraseña para continuar",
        "OK",
        false
      );
      handleProfile();
    }
  }
});
</script>
