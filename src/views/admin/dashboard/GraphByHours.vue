<template>
  <Box class="p-5">
    <div class="flex items-center h-10">
      <h2 class="text-lg font-medium truncate mr-5">Conexiones por hora</h2>
    </div>
    <div class="grid grid-cols-12 gap-6">
      <div class="col-span-12">
        <div class="report-chart">
          <div class="h-[275px]">
            <Graph
              type="bar"
              :chart-data="chartDataByHour"
              :options="chartOptions"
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
import { watch, ref, Ref } from "vue";

// services
import DashboardService from "../../../services/dashboardService";

// types
import { ChartData, ChartOptions } from "chart.js";
import { ItemConnectionDataByHour } from "../../../types/dashboardTypes";

// components
import Box from "../../../components/Boxes/Box.vue";
import Graph from "../../../components/graphics/Graph.vue";

// helpers
import dateHelpers from "../../../helpers/dateHelpers";

const props = defineProps({
  portalId: {
    type: Number,
  },
});

const minHour = 6;
const maxHour = 23;
const indexHours: number[] = [];

for (let i = minHour; i < maxHour; i++) {
  indexHours.push(i);
}

const connectionDataHours: Ref<ItemConnectionDataByHour[]> = ref([]);
const currentDate = dateHelpers.currentDate().format("YYYY-MM-DD");
const labels: Ref<string[]> = ref([
  "06:00 - 07:00",
  "07:00 - 08:00",
  "08:00 - 09:00",
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "13:00 - 14:00",
  "14:00 - 15:00",
  "15:00 - 16:00",
  "16:00 - 17:00",
  "17:00 - 18:00",
  "18:00 - 19:00",
  "19:00 - 20:00",
  "20:00 - 21:00",
  "21:00 - 22:00",
  "22:00 - 23:00",
  "23:00 - 00:00",
]);
const chartDataByHour: Ref<ChartData> = ref({
  labels: labels.value,
  datasets: [],
});

const chartOptions: Ref<ChartOptions> = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
});

const makeData = () => {
  const item: any = {
    label: "Conexiones",
    data: [],
    borderWidth: 0.5,
    borderColor: "#a7c35e",
    backgroundColor: "#a7c35e",
    pointBorderColor: "transparent",
    tension: 0.4,
  };
  indexHours.forEach((hour) => {
    const connections = connectionDataHours.value.find((c) => c.hour == hour);
    if (connections) {
      item.data.push(connections.count);
    } else {
      item.data.push(0)
    }
  });
  chartDataByHour.value.datasets = [item];
};

const getData = async () => {
  if (props.portalId) {
    const response = await DashboardService.getDataConnectionForHours(
      props.portalId,
      currentDate
    );
    const items = response.data.data;
    connectionDataHours.value =  items.timeInterval;
    makeData();
  }
};

const reset = () => {
  chartDataByHour.value.labels = [...labels.value]
  chartDataByHour.value.datasets = [
    {
      data: [...labels.value.map(() => 0)]
    }
  ]
};

watch(
  () => props.portalId,
  () => {
    if (props.portalId && props.portalId > 0) {
      getData();
    } else {
      reset();
    }
  }
);
</script>
