<template>
  <AppForm hide-button-submit :on-submit="save" :validation="$v" ref="form">
    <div class="col-span-12 p-3">
      <div class="grid grid-cols-12">
        <div class="col-span-12 items-center">
          <div class="mx-auto text-center">
            <span class="inline-block w-52 rounded-full overflow-hidden">
              <ImageProfileUser
                text-alt=""
                :image="userFormState.profileImage ?? imageDefault"
              />
            </span>
            <div class="block">
              <input
                type="file"
                name="profile_image"
                ref="inputFile"
                class="hidden"
                accept="image/*"
                @change="handleProfileImage"
              />
            </div>
          </div>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="Nombre"
            required
            :error="$v.firstName.$error ? String($v.firstName.$errors[0].$message) : ''"
          >
            <AppInput
              type="text"
              name="name_user"
              required
              :error="$v.firstName.$error"
              v-model="$v.firstName.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="Apellido"
            required
            :error="
              $v.lastName.$error ? String($v.lastName.$errors[0].$message) : ''
            "
          >
            <AppInput
              type="text"
              name="last_name_user"
              required
              :error="$v.lastName.$error"
              v-model="$v.lastName.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1" v-if="!editProfile">
          <FormGroup
            label="Correo de Acceso"
            required
            :error="$v.email.$error ? String($v.email.$errors[0].$message) : ''"
          >
            <AppInput
              type="email"
              name="email_user"
              required
              :error="$v.email.$error"
              v-model="$v.email.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="Contraseña"
            :required="actionForm == 'create'"
            :error="
              $v.password.$error ? String($v.password.$errors[0].$message) : ''
            "
          >
            <AppInput
              type="password"
              name="password_user"
              :placeholder="
                actionForm == 'edit'
                  ? 'Solo rellenar si desea modificar la contraseña'
                  : ''
              "
              :required="actionForm == 'create'"
              :error="$v.password.$error"
              v-model="$v.password.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="Confirmar Contraseña"
            :required="actionForm == 'create'"
            :error="
              $v.passwordConfirmation.$error
                ? String($v.passwordConfirmation.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="password"
              name="password_user_confirmation"
              :placeholder="
                actionForm == 'edit'
                  ? 'Solo rellenar si desea modificar la contraseña'
                  : ''
              "
              :required="actionForm == 'create'"
              :error="$v.passwordConfirmation.$error"
              v-model="$v.passwordConfirmation.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1" v-if="!editProfile">
          <FormGroup
            label="Rol"
            required
            :error="$v.role.$error ? String($v.role.$errors[0].$message) : ''"
          >
            <AppSelect
              :options="rolesOptions"
              name="rol_user"
              required
              :error="$v.role.id.$error"
              v-model.number="$v.role.id.$model"
              @change="$v.role.id.$model == userRoles.ADMIN_ROL.id ? $v.company.$model = null : ''"
            />
          </FormGroup>
        </div>
        <div
          class="col-span-6 p-1"
          v-if="$v.role.id.$model && $v.role.id.$model != userRoles.ADMIN_ROL.id && !editProfile"
        >
          <FormGroup
            label="Cliente"
            :required="$v.role.id.$model != userRoles.ADMIN_ROL.id"
            :error="
              $v.company.$error ? String($v.company.$errors[0].$message) : ''
            "
          >
            <AppSelect
              :options="companiesOptions"
              :required="$v.role.id.$model != userRoles.ADMIN_ROL.id"
              :error="$v.company.$error"
              v-model="$v.company.$model"
            />
          </FormGroup>
        </div>
      </div>
    </div>
  </AppForm>
</template>
<script lang="ts" setup>
//vue
import {
  onMounted,
  watch,
  ref,
  Ref,
  PropType,
  computed,
  ComputedRef,
} from "vue";

// components
import AppButton from "../../../components/AppButton.vue";
import AppInput from "../../../components/AppInput.vue";
import ImageProfileUser from "../../../components/ImageProfileUser.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppSelect from "../../../components/AppSelect.vue";
import AppForm from "../../../components/AppForm.vue";

// hooks
import userFormValidation from "../../../validations/users/userFormValidations";
import useCompanies from "../../../hooks/useCompanies";

// types
import { RoleType } from "../../../types/roleTypes";
import { SelectOptionsProp } from "../../../types/propsInputTypes";
import { User, UserRequest } from "../../../types/userTypes";

// services
import userServices from "../../../services/userServices";

// constants
import { imageDefault } from "../../../constants/profileImage";

// helpers
import { readAsDataURL } from "../../../helpers/readerFile";
import notificationsUtils from "../../../utils/notificationsUtils";
import { createUrlImage } from "../../../helpers/image";
import { getLabelRole } from "../../../helpers/role";

// constants
import userRoles from '../../../constants/rolesUser'

const emit = defineEmits(["saving", "save-success"]);

const props = defineProps({
  user: {
    type: Object as PropType<User | null>,
  },
  actionForm: {
    type: String as PropType<"create" | "edit">,
    required: true,
  },
  editProfile: {
    type: Boolean,
    default: false
  }
});

const { $v, userFormState, resetUserForm } = userFormValidation(
  props.actionForm
);
const { companies, getCompanies } = useCompanies();

const companiesOptions: ComputedRef<SelectOptionsProp> = computed(() => {
  return companies.value.map((c) => {
    return {
      value: c.id,
      text: c.name,
    };
  });
});

const roles: Ref<RoleType[]> = ref([
  {
    id: userRoles.ADMIN_ROL.id,
    name: "Super Admin",
  },
  {
    id: userRoles.COMPANY_ADMIN_ROL.id,
    name: "Cliente",
  },
  {
    id: userRoles.COMPANY_USER_ROL.id,
    name: "Usuario",
  },
]);
const rolesOptions: Ref<SelectOptionsProp> = ref(
  roles.value.map((rol) => {
    return {
      value: rol.id,
      text: getLabelRole(rol.id),
    };
  })
);

const inputFile: Ref<null | HTMLElement> = ref(null);
const handleProfileImage = async (event: Event) => {
  const files = (event.target as HTMLInputElement).files;
  if (files && files.length > 0) {
    const file = files[0];
    const base64Image = await readAsDataURL(file);
    userFormState.profileImage = String(base64Image);
  }
};

const setUser = () => {
  if (props.user) {
    userFormState.email = props.user.email;
    userFormState.firstName = props.user.firstName;
    userFormState.lastName = props.user.lastName;
    userFormState.role = props.user.role ?? { id: 0, name: ""};
    userFormState.password = "";
    userFormState.passwordConfirmation = "";
    userFormState.profileImage = props.user.profileImage ? createUrlImage(props.user.profileImage) : null;
    userFormState.company = Number(props.user.company?.id)
  }
};

const saving = ref(false);
const save = () => {
  saving.value = true;
  const body: UserRequest = {
    company: null,
    email: userFormState.email,
    lastName: userFormState.lastName,
    firstName: userFormState.firstName,
    password: userFormState.password,
    profileImage: userFormState.profileImage,
    role: userFormState.role,
  };
  if (userFormState.company) {
    body.company = {
      id: userFormState.company
    }
  }
  if (props.actionForm == "edit") {
    body.id = props.user?.id;
  }
  const request =
    props.actionForm == "create"
      ? userServices.create(body)
      : userServices.update(body);
  request
    .then((response) => {
      resetUserForm();
      notificationsUtils.success();
      saving.value = false;
      emit("save-success", response.data.data);
    })
    .catch((error) => {
      saving.value = false;
      notificationsUtils.error(error?.response?.data?.error ?? "Error");
    });
};

const form: Ref<any> = ref(null);
const submit = () => {
  form.value.handleSubmit();
};

defineExpose({
  submit,
});

onMounted(() => {
  if (!props.editProfile) {
    getCompanies();
  }
  if (!props.user) {
    resetUserForm();
  } else {
    setUser();
  }
});

watch(saving, () => {
  emit("saving", saving.value);
});
</script>
