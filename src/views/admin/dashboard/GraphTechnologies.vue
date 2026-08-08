<template>
  <div class="flex items-center h-10">
    <h2 class="text-lg font-medium truncate mr-5">Tecnologías</h2>
  </div>
  <Box class="p-5">
    <div class="grid grid-cols-12 gap-6">
      <div class="col-span-12 sm:col-span-4 md:col-span-4 xl:col-span-4">
        <h2 class="text-md font-medium truncate mr-5 text-center">
          Navegadores
        </h2>
        <hr
          class="border border-solid w-6/12 border-primary mx-auto bg-primary"
        />
        <div class="report-chart">
          <div class="h-[275px]">
            <Graph
              type="pie"
              :chart-data="chartDataBrowser"
              :options="chartOptionsBrowser"
              :height="250"
            />
          </div>
        </div>
      </div>
      <div class="col-span-12 sm:col-span-4 md:col-span-4 xl:col-span-4">
        <h2 class="text-md font-medium truncate mr-5 text-center">
          Dispositivos
        </h2>
        <hr
          class="border border-solid w-6/12 border-primary mx-auto bg-primary"
        />
        <div class="report-chart">
          <div class="h-[275px]">
            <Graph
              type="pie"
              :chart-data="chartDataDevice"
              :options="chartOptionsBrowser"
              :height="250"
            />
          </div>
        </div>
      </div>
      <div class="col-span-12 sm:col-span-4 md:col-span-4 xl:col-span-4">
        <h2 class="text-md font-medium truncate mr-5 text-center">
          Sistema Operativos
        </h2>
        <hr
          class="border border-solid w-6/12 border-primary mx-auto bg-primary"
        />
        <div class="report-chart">
          <div class="h-[275px]">
            <Graph
              type="pie"
              :chart-data="chartDataOS"
              :options="chartOptionsBrowser"
              :height="250"
            />
          </div>
        </div>
      </div>
    </div>
  </Box>
</template>
<script lang="ts" setup>
// vue
import { ref, Ref, watch } from "vue";

// services
import dashboardService from "../../../services/dashboardService";

// components
import Box from "../../../components/Boxes/Box.vue";
import Graph from "../../../components/graphics/Graph.vue";

// types
import { ChartData, ChartOptions } from "chart.js";
import { ResponseTechnologies, TechnologyDataResponse } from '../../../types/dashboardTypes'

// constants
import colors from "../../../constants/colors";

const props = defineProps({
  portalId: {
    type: Number,
  },
});

const loading = ref(false);

const defaultColors = [
  colors.primary(),
  "#a7c35e",
  colors.pending(),
  "#7403a9",
  colors.warning(),
  colors.success(),
  colors.slate[300](),
  colors.info(),
  colors.secondary(),
  colors.dark(),
  colors.danger(),
]

const dataInfoInit = {
  labels: [""],
  datasets: [
    {
      backgroundColor: [colors.primary()],
      data: [100],
    },
  ],
};

const chartDataBrowser: Ref<ChartData> = ref({ ...dataInfoInit });

const chartDataDevice: Ref<ChartData> = ref({ ...dataInfoInit });

const chartDataOS: Ref<ChartData> = ref({ ...dataInfoInit });

const chartOptionsBrowser: Ref<ChartOptions> = ref({
  responsive: true,
  maintainAspectRatio: false,
});

const getDataType = (type: keyof TechnologyDataResponse, technology: TechnologyDataResponse) => {
  const labels = technology[type].map(item => item.name)
  const data: number[] = []
  const colors: string[] = []

  labels.forEach((label, index) => {
    const item = technology[type].filter(item => item.name == label)
    if (item.length > 0) {
      data.push(item[0].total)
      colors.push(defaultColors[index])
    }
  })

  if (data.length == 0) {
    data.push(100)
    colors.push(defaultColors[0])
  }

  return { labels, data, colors }
}

const makeData = (technology: TechnologyDataResponse) => {
  const browserData = getDataType("browserCount", technology)
  chartDataBrowser.value = {
    labels: [
      ...browserData.labels
    ],
    datasets: [
      {
        data: [...browserData.data],
        backgroundColor: [...browserData.colors]
      }
    ]
  }
  const deviceData = getDataType("deviceCount", technology)
  chartDataDevice.value = {
    labels: [
      ...deviceData.labels
    ],
    datasets: [
      {
        data: [...deviceData.data],
        backgroundColor: [...deviceData.colors]
      }
    ]
  }
  const systemOperative = getDataType("operatingSystemCount", technology)
  chartDataOS.value = {
    labels: [
      ...systemOperative.labels
    ],
    datasets: [
      {
        data: [...systemOperative.data],
        backgroundColor: [...systemOperative.colors]
      }
    ]
  }
}

const getDataTechnologies = async () => {
  if (props.portalId) {
    loading.value = true;
    const response = await dashboardService.getDataTecnologies(props.portalId);
    const items = response.data.data
    makeData(items)
    loading.value = false
  }
};

const reset = () => {
  chartDataBrowser.value = {
    ...dataInfoInit,
  };
  chartDataDevice.value = {
    ...dataInfoInit,
  };
  chartDataOS.value = {
    ...dataInfoInit,
  };
};

watch(
  () => props.portalId,
  () => {
    if (props.portalId && props.portalId > 0) {
      getDataTechnologies();
    } else {
      reset();
    }
  }
);
</script>
