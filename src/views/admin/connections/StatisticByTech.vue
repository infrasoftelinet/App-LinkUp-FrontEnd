<template>
  <div v-if="loading">
    <div class="grip grid-cols-16">
      <div class="col-span-16 w-full flex justify-center items-center p-5">
        <div class="mx-auto">
          <Loader type="circles" color="primary"></Loader>
        </div>
      </div>
    </div>
  </div>
  <div class="report-chart" v-else>
    <div class="h-[275px]">
      <Graph
        type="pie"
        :chart-data="chartDataField"
        :options="chartOptionsField"
        :height="250"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// vue
import { ChartData, ChartOptions } from "chart.js";
import { ref, Ref, onMounted, PropType } from "vue";

// components
import Graph from "../../../components/graphics/Graph.vue";

// services
import ReportService from "../../../services/reportService";

// constants
import colors from "../../../constants/colors";
import Loader from "../../../components/loader/Loader.vue";
import {
  DEVICE_TYPE,
  BROWSER,
  OPERATING_SYSTEM,
  LOCALITY,
} from "../../../constants/techOptions";

const props = defineProps({
  captivePortalId: {
    type: Number as PropType<number>,
    required: true,
  },
  accessPointId: {
    type: Number as PropType<null | number>,
    required: true,
  },
  localityId: {
    type: Number,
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
  graphOption: {
    type: Number as PropType<
      | typeof DEVICE_TYPE
      | typeof BROWSER
      | typeof OPERATING_SYSTEM
      | typeof LOCALITY
    >,
    required: true,
  },
  clientMac: {
    type: String,
    required: false,
  },
});

const loading = ref(true);
const defaultColors = [
  colors.primary(),
  "#a7c35e",
  colors.pending(),
  colors.slate[800](),
  colors.warning(),
  colors.success(),
  colors.slate[300](),
  colors.info(),
  colors.secondary(),
  colors.dark(),
  colors.danger(),
];

const dataInfoInit = {
  labels: [""],
  datasets: [
    {
      backgroundColor: [colors.primary()],
      data: [100],
    },
  ],
};

const chartDataField: Ref<ChartData> = ref({ ...dataInfoInit });
const chartOptionsField: Ref<ChartOptions> = ref({
  responsive: true,
  maintainAspectRatio: false,
});

const getData = async () => {
  loading.value = true;
  const response = await ReportService.getClientTechStats(
    props.captivePortalId,
    props.graphOption,
    props.initialDate,
    props.finalDate,
    props.accessPointId ? props.accessPointId : null,
    props.localityId ? props.localityId : null,
    props.clientMac ? props.clientMac : null
  );
  const data = response.data.data;
  const labels = data.map((op) => op.option);
  const amounts: any = [];
  const colorsData: any = [];

  labels.forEach((label, index) => {
    const item = data.filter((item) => item.option == label);
    if (item.length > 0) {
      amounts.push(item[0].count);
      colorsData.push(defaultColors[index]);
    }
  });

  if (amounts.length == 0) {
    amounts.push(100);
    colorsData.push(defaultColors[0]);
  } else {
    chartDataField.value = {
      labels: [...labels],
      datasets: [
        {
          data: [...amounts],
          backgroundColor: [...colorsData],
        },
      ],
    };
  }

  loading.value = false;
};

onMounted(() => {
  getData();
});
</script>
