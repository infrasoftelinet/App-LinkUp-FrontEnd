<template>
  <TitlePage> Reporte de transeúntes </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <div class="grid grid-cols-12">
      <div
        class="sm:col-span-12 col-span-12 p-2"
        v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
      >
        <FormGroup label="Cliente">
          <AppSelect
            :options="companies.map((c) => ({ text: c.name, value: c.id }))"
            v-model="companyId"
            :disabled="loadingCompanies"
            @change="handleChangeCompany"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 col-span-12"
      >
        <FormGroup label="Localidad">
          <AppSelect
            :options="
              locations
                .filter((location) => location.isActive)
                .map((location) => ({
                  text: location.name,
                  value: location.id,
                }))
            "
            v-model="locationId"
            :disabled="loadingLocations"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="sm:col-span-12 col-span-12 md:col-span-12 lg:col-span-5 xl:col-span-5 p-2"
      >
        <div class="grid grid-cols-12">
          <div class="col-span-12 md:col-span-6 px-1">
            <FormGroup label="Desde">
              <AppInput
                v-model="initialDate"
                type="date"
                @change="
                  finalDate < initialDate ? (finalDate = initialDate) : ''
                "
                :max="dateHelpers.currentDateFormated()"
              ></AppInput>
            </FormGroup>
          </div>
          <div class="col-span-12 md:col-span-6 px-1">
            <FormGroup label="Hasta">
              <AppInput
                v-model="finalDate"
                type="date"
                :disabled="!initialDate"
                :min="initialDate"
                :max="dateHelpers.currentDateFormated()"
              ></AppInput>
            </FormGroup>
          </div>
        </div>
      </div>
      <div
        class="p-2 col-span-12 sm:col-span-12 md:col-span-12 lg:col-span-3 xl:col-span-3 xl:mt-5"
      >
        <AppButton
          size="md"
          class="mb-1"
          @click="search"
          :disabled="!companyId || !locationId"
        >
          <Loader
            color="black"
            type="bars"
            :size="20"
            classIcon="ml-2"
            v-if="
              loadingEngagementGraph ||
              loadingLoyaltyGraph ||
              loadingProximityGraph
            "
          />
          <template v-else>
            <Icon name="search" classIcon="mr-1" :width="20" :height="20" />
            Buscar
          </template>
        </AppButton>
      </div>
    </div>
  </div>
  <div class="col-span-12">
    <ProximityGraph
      :initial-date="initialDateForGraph"
      :final-date="finalDateForGraph"
      :passerbyDataServer="proximityGraphData"
    />
  </div>
  <div class="col-span-12">
    <EngagementGraph
      :initial-date="initialDateForGraph"
      :final-date="finalDateForGraph"
      :engagementby-data-server="engagementGraphData"
    />
  </div>
  <div class="col-span-12">
    <LoyaltyGraph
      :initial-date="initialDateForGraph"
      :final-date="finalDateForGraph"
      :loyalty-graphby-data-server="loyaltyGraphData"
    />
  </div>
</template>

<script lang="ts" setup>
// vue
import { Ref, ref, onMounted } from "vue";
import { useRouter } from "vue-router";

// store
import useAuthStore from "../../../stores/authStore";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import AppSelect from "../../../components/AppSelect.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppInput from "../../../components/AppInput.vue";
import Loader from "../../../components/loader/Loader.vue";
import ProximityGraph from "./passerbyMerakiGraph/Proximity.vue";
import EngagementGraph from "./passerbyMerakiGraph/Engagement.vue";
import LoyaltyGraph from "./passerbyMerakiGraph/Loyalty.vue";

// services
import CompanyService from "../../../services/companyServices";

// hooks
import useCompanies from "../../../hooks/useCompanies";
import useUser from "../../../hooks/useUser";
import useLocations from "../../../hooks/useLocation";
import usePasserbyMerakiReport from "../../../hooks/usePasserbyReport";

// constants
import userRoles from "../../../constants/rolesUser";
import { MERAKI } from "../../../constants/platforms";

// utils
import dateHelpers from "../../../helpers/dateHelpers";
import { validateUserUsePlatform } from "../../../helpers/userValidations";
import notifications from "../../../utils/notificationsUtils";

const router = useRouter();
const { userLogged } = useAuthStore();
const { user, getUser } = useUser();
const { locations, loadingLocations, getLocations } = useLocations();
const {
  loadingProximityGraph,
  getProximityGraph,
  proximityGraphData,
  loadingEngagementGraph,
  getEngagementGraph,
  engagementGraphData,
  loadingLoyaltyGraph,
  getLoyaltyGraph,
  loyaltyGraphData,
  resetAllData,
} = usePasserbyMerakiReport();

const companyId: Ref<number | null> = ref(null);
const locationId: Ref<number | null> = ref(null);
const rangeDate = dateHelpers.getDateRangeFromDate(
  dateHelpers.currentDate().format("YYYY-MM-DD"),
  -7,
  "days"
);
const initialDate = ref(rangeDate.dateEnd);
const finalDate = ref(rangeDate.dateInit);

// set date for graphs
const initialDateForGraph = ref(rangeDate.dateEnd);
const finalDateForGraph = ref(rangeDate.dateInit);

const { companies, getCompanies, loadingCompanies } = useCompanies();

const search = () => {
  console.log(
    "search >> ",
    locationId.value,
    companyId.value,
    initialDate.value,
    finalDate.value
  );
  if (
    locationId.value &&
    companyId.value &&
    initialDate.value &&
    finalDate.value
  ) {
    resetAllData();
    getProximityGraph(initialDate.value, finalDate.value, locationId.value);
    getEngagementGraph(initialDate.value, finalDate.value, locationId.value);
    getLoyaltyGraph(initialDate.value, finalDate.value, locationId.value);
    initialDateForGraph.value = initialDate.value;
    finalDateForGraph.value = finalDate.value;
  }
};

const getAll = () => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    getCompanies();
  } else {
    if (companyId.value) {
      getLocations(companyId.value, 1, 10000, MERAKI);
    }
  }
};

const handleChangeCompany = () => {
  locationId.value = null;
  if (companyId.value) {
    getLocations(companyId.value, 1, 10000, MERAKI);
  }
};

onMounted(async () => {
  if (userLogged?.role != userRoles.ADMIN_ROL) {
    // user is not admin, validate if user company has meraki platform active
    const validationPlatform = await validateUserUsePlatform(MERAKI);

    if (!validationPlatform) {
      // user company has not meraki platform active
      // show error message and redirect to home
      notifications.error("No posee permisos para acceder a esta sección.");
      router.push({ name: "dashboard" });
      return;
    }

    await getUser(Number(userLogged?.id));
    if (user.value.company) {
      companyId.value = user.value.company?.id;
      const companyUser = await CompanyService.company(companyId.value);
      companies.value.push(companyUser.data.data);
    }
  }
  getAll();
});
</script>
