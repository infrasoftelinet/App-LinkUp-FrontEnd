<template>
  <AppButton @click="exportExcell" :disabled="disabled || loadingConnections">
    <Icon name="file-text" classIcon="mr-1" :width="20" :height="20" />
    Exportar
    <Loader
      color="black"
      type="bars"
      :size="20"
      classIcon="ml-2"
      v-if="loadingConnections"
    />
  </AppButton>
</template>
<script lang="ts" setup>
// vues
import { PropType, Ref, ref } from "vue";

// hooks
import useConnections from "../../../hooks/useConnections";
import useConnectionsReport from "../../../hooks/useConnectionsReport";

// utils
import { formatDate } from "../../../helpers/formatDate";

// components
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import Loader from "../../../components/loader/Loader.vue";

// helpers
import createExcelFile from "../../../helpers/createExcelFile";
import { createHeaderName, getValueField } from "../../../utils/connections";

// types
import type { Header } from "vue3-easy-data-table";
import { AccessPoint } from "../../../types/accessPoint";
import { Portal } from "../../../types/portalTypes";

const props = defineProps({
  totalConnections: {
    type: Number,
    default: 0,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  companyId: {
    type: Number,
    required: true,
  },
  portalId: {
    type: Number,
    required: true,
  },
  accessPointId: {
    type: [Number, null] as PropType<number | null>,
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
  headers: {
    type: Array as PropType<Header[]>,
    default: () => [],
  },
  fileName: {
    type: String,
    required: true,
  },
  portalSelected: {
    type: Object as PropType<Portal | null>,
  },
  accessPoints: {
    type: Array as PropType<AccessPoint[]>,
    required: true,
  },
  locationId: {
    type: Number as PropType<number | null>,
    required: true,
  },
  typeReport: {
    type: String as PropType<"captive-portal" | "connections">,
    default: "connections",
  },
  withDetails: {
    type: Boolean,
    default: false,
  },
});

let items: Ref<any[]> = ref([]);
const { connections, getConnections, loadingConnections } = useConnections();

const connectionsReportHook = useConnectionsReport();

 

const getAllConnections = async () => {
  if (props.typeReport == "connections") {
    await getConnections(
      props.companyId,
      props.portalId,
      props.accessPointId,
      props.initialDate,
      props.finalDate,
      1,
      props.totalConnections,
      props.locationId,
      'connectionDate',
      'desc'
    );
    items.value = [...connections.value];
  } else {
    await connectionsReportHook.getConnections(
      props.companyId,
      props.portalId,
      props.accessPointId,
      props.initialDate,
      props.finalDate,
      1,
      props.totalConnections,
      props.locationId,
      'connectionDate',
      'desc'
    );
    items.value = [...connectionsReportHook.connections.value];
  }
};

const exportExcell = async () => {
  items.value = [];
  loadingConnections.value = true;
  await getAllConnections();
  items.value = items.value.map((item) => {
    item.connectionDate = formatDate(item.connectionDate);

    if (props.portalSelected) {
      props.portalSelected.fields.forEach((field) => {
        if (props.withDetails) {
          // @ts-ignore
          item[createHeaderName(field.label)] = getValueField(item.connectionDetail,field);
        }
      });
    }

    return item;
  });
  createExcelFile(props.headers, items.value, props.fileName);
  loadingConnections.value = false;
};
</script>
