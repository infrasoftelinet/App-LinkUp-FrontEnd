<template>
  <div class="flex flex-col">
    <div class="flex flex-col mt-1 mb-2">
      <h2 class="text-lg font-semibold">Proximidad</h2>
      <hr />
    </div>
    <div class="flex flex-row gap-3 justify-end">
      <label> Tasa de captura promedio diaria </label>
      <div class="square" :style="`--background-color: ${colors.info()}`"></div>
      <label>{{ passerbyDataServer.captureRatePercentage }}%</label>
    </div>
    <div class="flex flex-row box mt-2 p-5 overflow-scroll">
      <div class="grow w-3/4">
        <div class="h-[275px]">
          <Graph
            type="line"
            :chart-data="chartDataAp"
            :options="chartOptionsAp"
            :height="250"
          />
        </div>
      </div>
      <div class="flex flex-col gap-3">
        <div class="flex flex-row gap-3">
          <div
            class="square"
            :style="`--background-color: ${colors.primary()}`"
          ></div>
          <label>Transeúntes: {{ passerbyDataServer.passersbyAverage }}</label>
        </div>
        <div class="flex flex-row gap-3">
          <div
            class="square"
            :style="`--background-color: ${colors.warning()}`"
          ></div>
          <label>Visitantes: {{  passerbyDataServer.visitorsAverage }}</label>
        </div>
        <div class="flex flex-row gap-3">
          <div
            class="square"
            :style="`--background-color: ${colors.success()}`"
          ></div>
          <label>Conectados: {{  passerbyDataServer.connectedAverage }}</label>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// vue
import { ref, computed, ComputedRef, PropType, Ref } from "vue";

// components
import Graph from "../../../../components/graphics/Graph.vue";

// types
import { ChartData, ChartOptions } from "chart.js";
import { ProximityGraphData } from "../../../../types/PasserbyMerakiReportTypes";

// utils
import dateHelpers from "../../../../helpers/dateHelpers";

// constants
import colors from "../../../../constants/colors";

const props = defineProps({
  initialDate: {
    type: String,
    required: true,
  },
  finalDate: {
    type: String,
    required: true,
  },
  passerbyDataServer: {
    type: Object as PropType<ProximityGraphData>,
    required: true,
  },
});

const labels: ComputedRef<string[]> = computed(() => {
  return dateHelpers.getDateList(props.initialDate, props.finalDate);
});

const passerbyData: ComputedRef<number[]> = computed(() => {
  return labels.value.map((label) => {
    const passerbyDetail = props.passerbyDataServer.graphDetails.find(
      (detail) => detail.date.includes(label)
    );
    return passerbyDetail ? passerbyDetail.passersbyCount : 0;
  });
});

const visitorsData: ComputedRef<number[]> = computed(() => {
  return labels.value.map((label) => {
    const visitorDetail = props.passerbyDataServer.graphDetails.find((detail) =>
      detail.date.includes(label)
    );
    return visitorDetail ? visitorDetail.visitorsCount : 0;
  });
});

const connectedData: ComputedRef<number[]> = computed(() => {
  return labels.value.map((label) => {
    const connectedDetail = props.passerbyDataServer.graphDetails.find(
      (detail) => detail.date.includes(label)
    );
    return connectedDetail ? connectedDetail.connectedCount : 0;
  });
});

const chartDataAp: ComputedRef<ChartData> = computed(() => ({
  labels: labels.value,
  datasets: [
    {
      label: "Transeúntes",
      data: passerbyData.value,
      borderWidth: 2,
      borderColor: colors.primary(),
      backgroundColor: "transparent",
      pointBorderColor: "transparent",
      tension: 0.4,
    },
    {
      label: "Visitantes",
      data: visitorsData.value,
      borderWidth: 2,
      borderColor: colors.warning(),
      backgroundColor: "transparent",
      pointBorderColor: "transparent",
      tension: 0.4,
    },
    {
      label: "Conectados",
      data: connectedData.value,
      borderWidth: 2,
      borderColor: colors.success(),
      backgroundColor: "transparent",
      pointBorderColor: "transparent",
      tension: 0.4,
    },
  ],
}));

const chartOptionsAp: Ref<ChartOptions> = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
});
</script>

<style scoped>
.square {
  width: 20px;
  height: 20px;
  background-color: var(--background-color);
  display: inline-block;
}
</style>
