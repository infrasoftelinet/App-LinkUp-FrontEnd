<template>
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
  </DataTable>
</template>
<script setup lang="ts">
// vue
import { ref, Ref, PropType } from "vue";

// components
import DataTable from "../../../components/DataTable.vue";

// hooks
import useConnections from "../../../hooks/useConnections";

// helpers
import { formatDate } from "../../../helpers/formatDate";

// types
import type { Header } from "vue3-easy-data-table";
import { SortType } from "../../../types/pagination";

const props = defineProps({
  companyId: {
    type: Number as PropType<number | null>,
    required: true,
  },
  portalId: {
    type: Number as PropType<number | null>,
    required: true,
  },
  accessPointId: {
    type: Number as PropType<number | null>,
    required: true,
  },
  initialDate: {
    type: String,
    required: true,
  },
  finalDate: {
    type: String,
    required: true,
  },
  locationId: {
    type: Number,
    required: true,
  },
  macClient: {
    type: String,
    required: true,
  },
});

const headers: Header[] = [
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
  { text: "MAC Cliente", value: "userMacAddress", sortable: true },
  { text: "IP Cliente", value: "clientIp", sortable: true },
  { text: "Dispositivo", value: "deviceType", sortable: false },
  { text: "Sistema Operativo", value: "operatingSystem", sortable: false },
  { text: "Navegador", value: "browserName", sortable: false },
];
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

const getAllConnections = (
  page = 1,
  perPage = 10,
  sortBy: string = "connectionDate",
  sortType: SortType = "asc"
) => {
  const localityId =  props.locationId ? Number(props.locationId) : null;
  // El DataTable puede emitir sortBy/sortType vacíos al paginar; sin fallback la API responde 500
  let orderByColumn = sortBy || "connectionDate";
  const orderType: SortType = sortType || "asc";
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
  if (props.companyId)
    getConnections(
      props.companyId,
      Number(props.portalId),
      props.accessPointId,
      props.initialDate,
      props.finalDate,
      page,
      perPage,
      localityId,
      orderByColumn,
      orderType,
      props.macClient
    );
};

getAllConnections();
</script>
