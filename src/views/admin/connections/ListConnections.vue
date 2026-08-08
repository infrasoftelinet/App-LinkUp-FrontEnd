<template>
  <TitlePage> Listado de Conexiones </TitlePage>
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
        <FormGroup label="Portal Cautivo">
          <AppSelect
            :options="
              portalsByCompany.map((p) => ({ text: p.name, value: p.id }))
            "
            v-model="portalId"
            :disabled="loadingPortals || !companyId"
            @change="accessPointId = null"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 col-span-12"
      >
        <FormGroup label="Localidad">
          <AppSelect
            :options="[
              { text: 'Todos', value: '', selected: true },
              ...locations.map((c) => ({ text: c.name, value: c.id })),
            ]"
            empty-text="Todos"
            empty-selected
            v-model="locationId"
            :show-empty-text="false"
            :disabled="loadingLocations || !companyId || !portalId"
            @change="handleChangeLocation"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 col-span-12"
      >
        <FormGroup label="Punto de acceso">
          <AppSelect
            :options="accessPoints.map((a) => ({ text: a.name, value: a.id }))"
            v-model.number="accessPointId"
            empty-text="Todos"
            empty-selected
            :disabled="
              loadingAccessPoints || !companyId || !portalId || !locationId
            "
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="sm:col-span-12 col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 p-2"
      >
        <FormGroup label="Desde">
          <AppInput v-model="initialDate" type="date" @change="finalDate < initialDate ?  finalDate = initialDate : ''" :max="dateHelpers.currentDateFormated()"></AppInput>
        </FormGroup>
      </div>
      <div
        class="sm:col-span-12 col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 p-2"
      >
        <FormGroup label="Hasta">
          <AppInput v-model="finalDate" type="date" :disabled="!initialDate" :min="initialDate" :max="dateHelpers.currentDateFormated()"></AppInput>
        </FormGroup>
      </div>
      <div
        class="sm:col-span-12 col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 p-2"
      >
        <FormGroup label="Mac Cliente">
          <AppInput v-model="macClient" type="text" name="macClient" />
        </FormGroup>
      </div>
      <div
        class="p-2 col-span-12 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 md:pt-7"
      >
        <AppButton
          size="md"
          class="mb-1"
          @click="search"
          :disabled="!companyId || !portalId || loadingConnections"
        >
          <Loader
            color="black"
            type="bars"
            :size="20"
            classIcon="ml-2"
            v-if="loadingConnections"
          />
          <template v-else>
            <Icon name="search" classIcon="mr-1" :width="20" :height="20" />
            Buscar
          </template>
        </AppButton>
        <BtnExportExcelConnections
          size="md"
          class="mb-1 ml-2"
          color="success"
          :disabled="!companyId || !portalId || connections.length <= 0"
          :total-connections="totalConnections"
          :company-id="Number(companyId)"
          :access-point-id="accessPointId"
          :portal-id="Number(portalId)"
          :initial-date="initialDate"
          :final-date="finalDate"
          :file-name="getFileNameExcel()"
          :headers="headers"
          :portal-selected="portalSelected"
          :access-points="accessPoints"
          :locationId="locationId ? Number(locationId) : 0"
        >
          <Icon name="file-text" classIcon="mr-1" :width="20" :height="20" />
          Exportar
        </BtnExportExcelConnections>
      </div>
    </div>
    <DataTable
      :headers="headers"
      :items="connections"
      :loading="loadingConnections"
      :total="totalConnections"
      @change-pagination="getAllConnections"
      :page="pageConnections"
      :per-page="perPageConnections"
      :sort-by="sortByConnections"
      :sort-type="sortTypeConnections"
    >
      <template #item-connectionDate="{ connectionDate }">
        {{ formatDate(connectionDate) }}
      </template>
      <template #item-portal>
        {{ portalSelected ? portalSelected.name : "" }}
      </template>

      <template #header-deviceType>
        Dispositivo
        <template v-if="connections.length > 0">
          <AppButton
            size="sm"
            class="ml-3"
            @click="getStatisticsByTech(DEVICE_TYPE)"
          >
            <Icon name="activity" :width="15" :height="15" />
          </AppButton>
        </template>
      </template>
      <template #header-operatingSystem>
        Sistema Operativo
        <template v-if="connections.length > 0">
          <AppButton
            size="sm"
            class="ml-3"
            @click="getStatisticsByTech(OPERATING_SYSTEM)"
          >
            <Icon name="activity" :width="15" :height="15" />
          </AppButton>
        </template>
      </template>
      <template #header-browserName>
        Navegador
        <template v-if="connections.length > 0">
          <AppButton
            size="sm"
            class="ml-3"
            @click="getStatisticsByTech(BROWSER)"
          >
            <Icon name="activity" :width="15" :height="15" />
          </AppButton>
        </template>
      </template>
      <template #header-localityName>
        Localidad
        <template v-if="connections.length > 0">
          <AppButton
            size="sm"
            class="ml-3"
            @click="getStatisticsByTech(LOCALITY)"
          >
            <Icon name="activity" :width="15" :height="15" />
          </AppButton>
        </template>
      </template>
    </DataTable>
  </div>
  <Modal
    v-model="showModalStatisticByTech"
    hide-footer
    title="Estadísticas"
    @hide="showModalStatisticByTech = false"
    size="lg"
  >
    <StatisticByTech
      :captive-portal-id="Number(portalId)"
      :access-point-id="accessPointId"
      :locality-id="Number(locationId)"
      :initial-date="initialDate"
      :final-date="finalDate"
      :graph-option="graphOption"
      :client-mac="macClient"
    />
  </Modal>
</template>
<script lang="ts" setup>
// vue
import { computed, Ref, ref, onMounted, ComputedRef } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import DataTable from "../../../components/DataTable.vue";
import AppSelect from "../../../components/AppSelect.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppInput from "../../../components/AppInput.vue";
import BtnExportExcelConnections from "./BtnExportExcelConnections.vue";
import Loader from "../../../components/loader/Loader.vue";
import StatisticByTech from "./StatisticByTech.vue";

// types
import type { Header } from "vue3-easy-data-table";
import { Portal } from "../../../types/portalTypes";
import { SortType } from "../../../types/pagination";

// hooks
import useCompanies from "../../../hooks/useCompanies";
import usePortals from "../../../hooks/usePortals";
import useAccessPoints from "../../../hooks/useAccessPoints";
import useConnections from "../../../hooks/useConnections";
import useUser from "../../../hooks/useUser";
import useFieldTypes from "../../../hooks/useFieldTypes";
import useLocation from "../../../hooks/useLocation";

// utils
import notifications from "../../../utils/notificationsUtils";
import { formatDate } from "../../../helpers/formatDate";
import dateHelpers from "../../../helpers/dateHelpers";

// constants
import userRoles from "../../../constants/rolesUser";
import Modal from "../../../components/Modal.vue";
import rolesUser from "../../../constants/rolesUser";
import {
  DEVICE_TYPE,
  BROWSER,
  OPERATING_SYSTEM,
  LOCALITY,
} from "../../../constants/techOptions";

const mainHeaders: Header[] = [
  { text: "Fecha", value: "connectionDate", sortable: true },
  {
    text: "Portal Cautivo",
    value: "captivePortalName",
    sortable: true,
  },
  { text: "Punto de Acceso", value: "accessPointName", sortable: true },
  { text: "MAC AP", value: "apMacAddress", sortable: true },
  { text: "Descripción", value: "description", sortable: true },
  { text: "Ubicación", value: "location", sortable: true },
  { text: "Localidad", value: "localityName", sortable: false },
];

const lastHeader: Header[] = [
  { text: "MAC Cliente", value: "userMacAddress", sortable: true },
  { text: "IP Cliente", value: "clientIp", sortable: true },
  { text: "Dispositivo", value: "deviceType", sortable: false },
  { text: "Sistema Operativo", value: "operatingSystem", sortable: false },
  { text: "Navegador", value: "browserName", sortable: false },
];

const { userLogged } = useAuthStore();
const companyId: Ref<number | null> = ref(null);
const portalId: Ref<number | null> = ref(null);
const accessPointId: Ref<number | null> = ref(null);
const initialDate = ref(dateHelpers.currentDate().format("YYYY-MM-DD"));
const finalDate = ref(dateHelpers.currentDate().format("YYYY-MM-DD"));
const { user, getUser } = useUser();
const macClient = ref("")

const { locations, getLocations, loadingLocations } = useLocation();
const locationId: Ref<number | string> = ref("");

const { companies, getCompanies, loadingCompanies } = useCompanies();
const { portals, getPortals, loadingPortals } = usePortals();
const portalsByCompany = computed(() => {
  return portals.value.filter((p) => p.company.id == companyId.value);
});
const {
  accessPoints,
  getAccessPointByLocalityAndCaptivePortal,
  loadingAccessPoints,
} = useAccessPoints();
const {
  connections,
  getConnections,
  loadingConnections,
  totalConnections,
  pageConnections,
  perPageConnections,
  sortByConnections,
  sortTypeConnections,
} = useConnections();
sortByConnections.value = mainHeaders[0].value;

const { getFieldTypes, fieldTypes } = useFieldTypes();
getFieldTypes();

const portalSelected: ComputedRef<Portal | null> = computed(() => {
  if (portalId.value) {
    const p = portals.value.find((p) => p.id == portalId.value);
    if (p) {
      return p;
    }
  }
  return null;
});

const headers = computed(() => {
  const headers: Header[] = [...mainHeaders.map((h) => h)];
  headers.push(...lastHeader.map((h) => h));
  return headers;
});

const showModalStatisticByTech = ref(false);
const graphOption: Ref<typeof DEVICE_TYPE | typeof BROWSER | typeof OPERATING_SYSTEM> = ref(DEVICE_TYPE);

const getAllConnections = (
  page = 1,
  perPage = 10,
  sortBy: string = "",
  sortType: SortType = "asc"
) => {
  const localityId = locationId.value ? Number(locationId.value) : null;

  let orderByColumn = sortBy;
  if (sortBy == "captivePortalName") {
    orderByColumn = "captivePortal";
  }
  if (sortBy == "accessPointName") {
    orderByColumn = "accessPoint";
  }
  if (sortBy == "localityName") {
    orderByColumn = "locality";
  }
  if (sortBy == "clientIp") {
    orderByColumn = "userIp";
  }

  if (companyId.value && portalId.value) {
    getConnections(
      Number(companyId.value),
      Number(portalId.value),
      accessPointId.value,
      initialDate.value,
      finalDate.value,
      page,
      perPage,
      localityId,
      orderByColumn,
      sortType,
      macClient.value
    );
  }
};

const search = () => {
  if (!companyId.value) {
    return notifications.error("Debe selecionar un cliente.");
  }
  if (!portalId.value && !accessPointId.value) {
    return notifications.error(
      "Debe seleccionar un portal cautivo o un punto de acceso para continuar."
    );
  }
  getAllConnections(
    1,
    perPageConnections.value,
    sortByConnections.value,
    sortTypeConnections.value
  );
};

const getAll = () => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    getCompanies();
  }
  getPortals(1, 100000);
};

const getFileNameExcel = (): string => {
  let filename = "";
  if (userLogged?.role?.id == rolesUser.ADMIN_ROL.id) {
    filename +=
      "Cliente " +
      companies.value.find((c) => Number(c.id) == Number(companyId.value))
        ?.name;
    filename += ", ";
  }

  filename += "Portal " + portalSelected.value?.name + ", ";

  if (accessPointId.value && accessPointId.value > 0) {
    filename += "AP ";
    filename +=
      accessPoints.value.find(
        (a) => Number(a.id) == Number(accessPointId.value)
      )?.name + ", ";
  } else {
    filename += "AP Todos, ";
  }

  filename += "Desde " + initialDate.value + " ";
  filename += "Hasta " + finalDate.value;
  return filename;
};

const handleChangeCompany = () => {
  portalId.value = null;
  accessPointId.value = null;
  if (companyId.value) {
    getLocations(companyId.value);
  }
};

const handleChangeLocation = () => {
  accessPointId.value = null;
  if (portalId.value && locationId.value) {
    getAccessPointByLocalityAndCaptivePortal(
      Number(locationId.value),
      portalId.value
    );
  }
};

const getStatisticsByTech = (tech: number) => {
  graphOption.value = tech as typeof DEVICE_TYPE | typeof BROWSER | typeof OPERATING_SYSTEM;
  showModalStatisticByTech.value = true;
};

onMounted(async () => {
  if (userLogged?.role != userRoles.ADMIN_ROL) {
    await getUser(Number(userLogged?.id));
    if (user.value.company) {
      companyId.value = user.value.company?.id;
      getLocations(companyId.value);
    }
  }
  getAll();
});
</script>
