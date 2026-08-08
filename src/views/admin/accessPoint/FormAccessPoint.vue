<template>
  <AppForm hide-button-submit :on-submit="save" :validation="$v" ref="form">
    <div class="col-span-12 p-3">
      <div class="grid grid-cols-12">
        <div class="sm:col-span-12 md:col-span-6 p-1">
          <FormGroup
            label="Nombre"
            required
            :error="$v.name.$error ? String($v.name.$errors[0].$message) : ''"
          >
            <AppInput
              type="text"
              name="name_access_point"
              required
              :error="$v.name.$error"
              v-model="$v.name.$model"
            />
          </FormGroup>
        </div>
        <div class="sm:col-span-12 md:col-span-6 p-1">
          <FormGroup
            label="Serial"
            required
            :error="
              $v.serial.$error ? String($v.serial.$errors[0].$message) : ''
            "
          >
            <AppInput
              type="text"
              name="serial"
              required
              :error="$v.serial.$error"
              v-model="$v.serial.$model"
            />
          </FormGroup>
        </div>
        <div class="sm:col-span-12 md:col-span-6 p-1">
          <FormGroup
            label="Mac Address"
            required
            :error="
              $v.macAddress.$error
                ? String($v.macAddress.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="mac_address"
              required
              :error="$v.macAddress.$error"
              v-model="$v.macAddress.$model"
            />
          </FormGroup>
        </div>
        <div class="sm:col-span-12 md:col-span-6 p-1">
          <FormGroup
            label="Descripción"
            required
            :error="
              $v.description.$error
                ? String($v.description.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="description?accespoint"
              required
              :error="$v.description.$error"
              v-model="$v.description.$model"
            />
          </FormGroup>
        </div>
        <div class="sm:col-span-12 md:col-span-6 p-1">
          <FormGroup
            label="Ubicación"
            required
            :error="
              $v.location.$error ? String($v.location.$errors[0].$message) : ''
            "
          >
            <AppInput
              type="text"
              name="location_accesspoint"
              required
              :error="$v.location.$error"
              v-model="$v.location.$model"
            />
          </FormGroup>
        </div>
        <div class="sm:col-span-12 md:col-span-6 p-1" v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id">
          <FormGroup
            label="Cliente"
            required
          >
            <AppSelect
              name="company"
              required
              v-model.number="companyUser"
              :options="companies.map((c) => ({ text: c.name, value: c.id }))"
              :disabled="loadingCompanies"
              @change="handleChangeCompany"
            />
          </FormGroup>
        </div>
        <div class="sm:col-span-12 md:col-span-6 p-1">
          <FormGroup
            label="Portal Cautivo"
            required
            :error="
              $v.captivePortal.id.$error
                ? String($v.captivePortal.id.$errors[0].$message)
                : ''
            "
          >
            <AppSelect
              name="captivePortal"
              required
              :error="$v.captivePortal.id.$error"
              v-model.number="$v.captivePortal.id.$model"
              :options="portalsOptions"
            />
          </FormGroup>
        </div>
        <div class="sm:col-span-12 md:col-span-6 p-1">
          <FormGroup
            label="Localidad"
            required
            :error="
              $v.locality.id.$error
                ? String($v.locality.id.$errors[0].$message)
                : ''
            "
          >
            <AppSelect
              name="location"
              required
              :error="$v.locality.id.$error"
              v-model.number="$v.locality.id.$model"
              :options="locationsOptions"
              :disabled="loadingLocations"
            />
          </FormGroup>
        </div>        
        <div class="sm:col-span-12 md:col-span-6 p-1">
          <FormGroup
            label="Plataforma"
            required
            :error="
              $v.platform.id.$error
                ? String($v.platform.id.$errors[0].$message)
                : ''
            "
          >
            <AppSelect
              name="platform"
              required
              :error="$v.platform.id.$error"
              v-model.number="$v.platform.id.$model"
              :options="platforms.map((p) => ({ text: p.name, value: p.id }))"
              @change="handlePlatform"
            />
          </FormGroup>
        </div>
      </div>
      <div class="grid grid-cols-12" v-if="$v.platform.id.$model > 0">
        <div class="col-span-12 p-1">
          <h2 class="font-medium text-base mb-2">
            Credenciales accesso a la plataforma
          </h2>
          <hr />
        </div>
      </div>
      <div class="grid grid-cols-12">
        <template v-if="$v.platform.id.$model == PLATFORMS.MERAKI || $v.platform.id.$model == PLATFORMS.ARUBA_NETWORK">
          <div class="sm:col-span-12 md:col-span-6 p-1">
            <FormGroup
              :label="$v.platform.id.$model == PLATFORMS.MERAKI ? 'MERAKI API KEY' : 'Customer ID'"
              required
              :error="
                $v.platformApiKey.$error
                  ? String($v.platformApiKey.$errors[0].$message)
                  : ''
              "
            >
              <AppInput
                type="text"
                name="platformApiKey"
                required
                :error="$v.platformApiKey.$error"
                v-model="$v.platformApiKey.$model"
              />
            </FormGroup>
          </div>
        </template>
        <template v-if="$v.platform.id.$model == PLATFORMS.MERAKI">
          <div class="sm:col-span-12 md:col-span-6 p-1">
            <FormGroup
              label="MERAKI LOCATION API VALIDATOR"
              required
              :error="
                $v.merakiLocationAPIToken.$error
                  ? String($v.merakiLocationAPIToken.$errors[0].$message)
                  : ''
              "
            >
              <AppInput
                type="text"
                name="merakiLocationAPIToken"
                required
                :error="$v.merakiLocationAPIToken.$error"
                v-model="$v.merakiLocationAPIToken.$model"
              />
            </FormGroup>
          </div>
        </template>
        <div
          class="sm:col-span-12 md:col-span-6 p-1"
          v-if="
            $v.platform.id.$model == PLATFORMS.UBIQUITI ||
            $v.platform.id.$model == PLATFORMS.FORTINET ||
            $v.platform.id.$model == PLATFORMS.ARUBA_NETWORK
          "
        >
          <FormGroup
            :label="
              $v.platform.id.$model == PLATFORMS.UBIQUITI
                ? 'User controller'
                : 'Usuario'
            "
            required
            :error="
              $v.platformUser.$error
                ? String($v.platformUser.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="platformUser"
              required
              :error="$v.platformUser.$error"
              v-model="$v.platformUser.$model"
            />
          </FormGroup>
        </div>
        <div
          class="sm:col-span-12 md:col-span-6 p-1"
          v-if="
            $v.platform.id.$model == PLATFORMS.UBIQUITI ||
            $v.platform.id.$model == PLATFORMS.FORTINET ||
            $v.platform.id.$model == PLATFORMS.ARUBA_NETWORK
          "
        >
          <FormGroup
            :label="
              $v.platform.id.$model == PLATFORMS.UBIQUITI
                ? 'Password controller'
                : 'Contraseña'
            "
            required
            :error="
              $v.platformPassword.$error
                ? String($v.platformPassword.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="platformPassword"
              required
              :error="$v.platformPassword.$error"
              v-model="$v.platformPassword.$model"
            />
          </FormGroup>
        </div>
        <div
          class="sm:col-span-12 md:col-span-6 p-1"
          v-if="$v.platform.id.$model == PLATFORMS.UBIQUITI || $v.platform.id.$model == PLATFORMS.ARUBA_NETWORK"
        >
          <FormGroup
            :label="$v.platform.id.$model == PLATFORMS.UBIQUITI ? 'Site ID' : 'Cliente ID'"
            required
            :error="
              $v.ubiquitiSiteId.$error
                ? String($v.ubiquitiSiteId.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="ubiquitiSiteId"
              required
              :error="$v.ubiquitiSiteId.$error"
              v-model="$v.ubiquitiSiteId.$model"
            />
          </FormGroup>
        </div>
        <template v-if="$v.platform.id.$model == PLATFORMS.ARUBA_NETWORK">
          <div class="sm:col-span-12 md:col-span-6 p-1">
            <FormGroup
              label="Client secret "
              required
              :error="
                $v.platformApiKey.$error
                  ? String($v.platformSecretKey.$errors[0].$message)
                  : ''
              "
            >
              <AppInput
                type="text"
                name="platformSecretKey"
                required
                :error="$v.platformSecretKey.$error"
                v-model="$v.platformSecretKey.$model"
              />
            </FormGroup>
          </div>
        </template>
        <div
          class="sm:col-span-12 md:col-span-6 p-1"
          v-if="
            $v.platform.id.$model == PLATFORMS.UBIQUITI ||
            $v.platform.id.$model == PLATFORMS.ARUBA_NETWORK
          "
        >
          <FormGroup
            :label="
              $v.platform.id.$model == PLATFORMS.UBIQUITI
                ? 'Url Controller'
                : 'API URL'
            "
            required
            :error="
              $v.ubiquitiUrlController.$error
                ? String($v.ubiquitiUrlController.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="ubiquitiUrlController"
              required
              :error="$v.ubiquitiUrlController.$error"
              v-model="$v.ubiquitiUrlController.$model"
            />
          </FormGroup>
        </div>
        <div
          class="sm:col-span-12 md:col-span-6 p-1"
          v-if="$v.platform.id.$model == PLATFORMS.UBIQUITI"
        >
          <FormGroup
            label="Version Unifi"
            required
            :error="
              $v.ubiquitiUnifiVersion.$error
                ? String($v.ubiquitiUnifiVersion.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="text"
              name="ubiquitiUnifiVersion"
              required
              :error="$v.ubiquitiUnifiVersion.$error"
              v-model="$v.ubiquitiUnifiVersion.$model"
            />
          </FormGroup>
        </div>
        <div
          class="sm:col-span-12 md:col-span-6 py-6 px-5"
          v-if="$v.platform.id.$model == PLATFORMS.UBIQUITI"
        >
          <AppCheckbox v-model="accessPointState.ubiquitiUniFiOS" /> Unifi OS
        </div>
      </div>
    </div>
  </AppForm>
</template>
<script lang="ts" setup>
// vue
import {
  PropType,
  Ref,
  ref,
  onMounted,
  watch,
  computed,
  ComputedRef,
} from "vue";

// components
import AppForm from "../../../components/AppForm.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppInput from "../../../components/AppInput.vue";
import AppSelect from "../../../components/AppSelect.vue";
import AppCheckbox from "../../../components/AppCheckbox.vue";

// services
import AccessPointService from "../../../services/accessPointService";

// types
import { AccessPoint, AccessPointRequest } from "../../../types/accessPoint";
import { SelectOptionItemProp } from "../../../types/propsInputTypes";

// store
import useAuthStore from "../../../stores/authStore";

// hooks
import accessPointFormValidation from "../../../validations/accessPoint/accessPointValidations";
import usePortals from "../../../hooks/usePortals";
import useLocations from "../../../hooks/useLocation";
import usePlatforms from "../../../hooks/usePlatforms";
import useCompanies from "../../../hooks/useCompanies";

// constants
import notificationsUtils from "../../../utils/notificationsUtils";
import { PLATFORMS } from "../../../constants/platforms";
import userRoles from "../../../constants/rolesUser";

const emit = defineEmits(["saving", "save-success"]);

const props = defineProps({
  accessPoint: {
    type: Object as PropType<AccessPoint | null>,
  },
  actionForm: {
    type: String as PropType<"create" | "edit">,
    required: true,
  },
});

const { userLogged } = useAuthStore();

const { portals, getPortals } = usePortals();

const { locations, getLocations, loadingLocations } = useLocations();
const { companies, getCompanies, loadingCompanies } = useCompanies();
const companyUser: Ref<number|undefined> = ref(undefined)

const { $v, accessPointState, resetAccessPointForm } =
  accessPointFormValidation();
const { platforms, getPlatforms } = usePlatforms();
getPlatforms();
const form: Ref<any> = ref(null);
const saving = ref(false);

const portalsOptions: ComputedRef<SelectOptionItemProp[]> = computed(() => {
  return portals.value.map((portal) => {
    return {
      value: portal.id,
      text: portal.name,
    };
  });
});

const locationsOptions: ComputedRef<SelectOptionItemProp[]> = computed(() => {
  return locations.value.filter(location => location.isActive).map((location) => {
    return {
      value: location.id,
      text: `${location.name} - ${location.companyName}`,
    };
  });
});

const handlePlatform = () => {
  accessPointState.accessPointFields = [];
  if (accessPointState.platform.id == PLATFORMS.MERAKI) {
    accessPointState.platformPassword = "";
    accessPointState.ubiquitiSiteId = "";
    accessPointState.ubiquitiUnifiVersion = "";
    accessPointState.ubiquitiUrlController = "";
    accessPointState.platformUser = "";
  } else {
    accessPointState.platformApiKey = "";
  }
  accessPointState.platformSecretKey = "";
  
};

const setAccessPoint = () => {
  if (props.accessPoint) {
    // set access point for edit
    const ap = props.accessPoint;
    accessPointState.id = ap.id;
    accessPointState.description = ap.description;
    accessPointState.location = ap.location;
    accessPointState.macAddress = ap.macAddress;
    accessPointState.serial = ap.serial;
    accessPointState.name = ap.name;
    accessPointState.captivePortal = {
      id: ap.captivePortal.id,
    };
    accessPointState.locality = {
      id: ap.locality.id,
    };
    accessPointState.platform = {
      id: ap.platform.id,
    };
    accessPointState.platformApiKey = ap.platformApiKey;
    accessPointState.platformSecretKey = ap.platformSecretKey;
    accessPointState.platformPassword = ap.platformPassword;
    accessPointState.ubiquitiSiteId = ap.ubiquitiSiteId;
    accessPointState.ubiquitiUnifiVersion = ap.ubiquitiUnifiVersion;
    accessPointState.ubiquitiUrlController = ap.ubiquitiUrlController;
    accessPointState.platformUser = ap.platformUser;
    accessPointState.ubiquitiUniFiOS = ap.ubiquitiUniFiOS;
    accessPointState.merakiLocationAPIToken = ap.merakiLocationAPIToken;
  } else {
    accessPointState.id = undefined;
    accessPointState.description = "";
    accessPointState.location = "";
    accessPointState.macAddress = "";
    accessPointState.macAddress = "";
    accessPointState.name = "";
    accessPointState.serial = "";
    accessPointState.captivePortal = {
      id: 0,
    };
    accessPointState.locality = {
      id: 0,
    };    
    accessPointState.platform = {
      id: 0,
    };
    accessPointState.platformApiKey = "";
    accessPointState.platformPassword = "";
    accessPointState.ubiquitiSiteId = "";
    accessPointState.ubiquitiUnifiVersion = "";
    accessPointState.ubiquitiUrlController = "";
    accessPointState.platformUser = "";
    accessPointState.ubiquitiUniFiOS = false;
    accessPointState.merakiLocationAPIToken = "";
  }
};

const submit = () => {
  form.value.handleSubmit();
};

const save = () => {
  saving.value = true;
  const body: AccessPointRequest = {
    ...accessPointState,
  };
  const request =
    props.actionForm == "create"
      ? AccessPointService.create(body)
      : AccessPointService.update(body);
  request
    .then(() => {
      resetAccessPointForm();
      notificationsUtils.success();
      saving.value = false;
      emit("save-success");
    })
    .catch((error) => {
      saving.value = false;
      notificationsUtils.error(error?.response?.data?.error ?? "Error");
    });
};

const handleChangeCompany = () => {
  getPortals(1, 10000, companyUser.value);
  getLocations(companyUser.value, 1, 10000);
}

onMounted(async () => {
  setAccessPoint();
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    companyUser.value = undefined;
    await getCompanies();
    if (props.actionForm == "edit" && props.accessPoint) {
      const { captivePortal } = props.accessPoint;
      companyUser.value = captivePortal.company.id;
      handleChangeCompany();
    }
  } else {
    companyUser.value = userLogged?.company?.id;
    handleChangeCompany();
  }
});

watch(saving, () => {
  emit("saving", saving.value);
});

defineExpose({
  submit,
});
</script>
