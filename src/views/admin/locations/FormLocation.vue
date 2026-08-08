<template>
  <AppForm hide-button-submit :on-submit="save" :validation="$v" ref="form">
    <div class="col-span-12 p-3">
      <div class="grid grid-cols-12">
        <div class="col-span-6 p-1">
          <FormGroup
            label="Nombre"
            required
            :error="$v.name.$error ? String($v.name.$errors[0].$message) : ''"
          >
            <AppInput
              type="text"
              name="name_client"
              required
              :error="$v.name.$error"
              v-model="$v.name.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="Descripción"
            required
            :error="$v.description.$error ? String($v.description.$errors[0].$message) : ''"
          >
            <AppInput
              type="text"
              name="description"
              required
              :error="$v.description.$error"
              v-model="$v.description.$model"
            />
          </FormGroup>
        </div>
        <div class="col-span-6 p-1">
          <FormGroup
            label="Cliente"
            required
            :error="
              $v.companyId.$error ? String($v.companyId.$errors[0].$message) : ''
            "
            v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
          >
            <AppSelect
              :options="companiesOptions"
              v-model="$v.companyId.$model"
              :error="$v.companyId.$error"
              required
            />
          </FormGroup>
        </div>
      </div>
    </div>
  </AppForm>
</template>
<script lang="ts" setup>
// vue
import { PropType, Ref, ref, onMounted, watch, ComputedRef, computed } from "vue";

// components
import AppForm from "../../../components/AppForm.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppInput from "../../../components/AppInput.vue";
import AppSelect from "../../../components/AppSelect.vue";
import AppCheckbox from "../../../components/AppCheckbox.vue";

// services
import LocationServices from "../../../services/locationServices";

// types
import { Location, LocationRequest } from "../../../types/locationTypes";
import { SelectOptionsProp } from "../../../types/propsInputTypes";
// hooks
import locationFormValidation from "../../../validations/locations/locationFormValidations";
import useCompanies from "../../../hooks/useCompanies";
// store
import useAuthStore from "../../../stores/authStore";
// constants
import notificationsUtils from "../../../utils/notificationsUtils";
import userRoles from "../../../constants/rolesUser";

const emit = defineEmits(["saving", "save-success"]);

const { userLogged } = useAuthStore();

const props = defineProps({
  location: {
    type: Object as PropType<Location | null>,
  },
  actionForm: {
    type: String as PropType<"create" | "edit">,
    required: true,
  },
});

const { $v, locationFormState, resetLocationForm } = locationFormValidation();
const form: Ref<any> = ref(null);
const saving = ref(false);
const { getCompanies, companies } = useCompanies();
const companiesOptions: ComputedRef<SelectOptionsProp> = computed(() => {
  return companies.value.map((c) => {
    return {
      value: c.id,
      text: c.name,
    };
  });
});

const setLocation = () => {
  if (props.location) {
    locationFormState.name = props.location.name;
    locationFormState.description = props.location.description;
    locationFormState.companyId = props.location.companyId;
    locationFormState.companyName = props.location.companyName;
    locationFormState.isActive = props.location.isActive;
  }
};

const submit = () => {
  form.value.handleSubmit();
};
const save = () => {
  saving.value = true;
  const body: LocationRequest = {
    name: locationFormState.name,
    description: locationFormState.description,
    companyId: locationFormState.companyId,
    isActive: locationFormState.isActive,
    companyName: locationFormState.companyName
  };
  if (props.actionForm == "edit") {
    body.id = props.location?.id;
  }
  const request =
    props.actionForm == "create"
      ? LocationServices.create(body)
      : LocationServices.update(body);
  request
    .then(() => {
      resetLocationForm();
      notificationsUtils.success();
      saving.value = false;
      emit("save-success");
    })
    .catch((error) => {
      saving.value = false;
      notificationsUtils.error(error?.response?.data?.error ?? "Error");
    });
};

onMounted(() => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    getCompanies();
  }
  if (!props.location) {
    resetLocationForm();
  } else {
    setLocation();
  }
});

watch(saving, () => {
  emit("saving", saving.value);
});

defineExpose({
  submit,
});
</script>
