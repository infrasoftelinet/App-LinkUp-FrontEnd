<template>
  <div class="flex flex-col">
    <div class="flex flex-col mt-1 mb-2">
      <h2 class="text-lg font-semibold">Lealtad</h2>
      <hr />
    </div>
    <div class="flex flex-row gap-3 justify-end">
      <label> Tasa promedio diaria </label>
      <div class="square" :style="`--background-color: ${colors.info()}`"></div>
      <label>{{ loyaltyGraphbyDataServer.dailyRepeatPercentage }}%</label>
    </div>
    <div class="flex flex-row box mt-2 p-5 overflow-scroll gap-8">
      <div class="grow w-3/4">
        <div class="h-[275px]">
          <Graph
            type="bar"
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
          <label>Ocasional: {{ loyaltyGraphbyDataServer.occasionalAverage }}</label>
        </div>
        <div class="flex flex-row gap-3">
          <div
            class="square"
            :style="`--background-color: ${colors.warning()}`"
          ></div>
          <label>Semanal: {{  loyaltyGraphbyDataServer.weeklyAverage }}</label>
        </div>
        <div class="flex flex-row gap-3">
          <div
            class="square"
            :style="`--background-color: ${colors.success()}`"
          ></div>
          <label>Diario: {{  loyaltyGraphbyDataServer.dailyAverage }}</label>
        </div>
        <div class="flex flex-row gap-3">
          <div
            class="square"
            :style="`--background-color: ${colors.pending()}`"
          ></div>
          <label>Primera vez: {{  loyaltyGraphbyDataServer.firstTimeAverage }}</label>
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
import { LoyaltyGraphData } from "../../../../types/PasserbyMerakiReportTypes";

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
  loyaltyGraphbyDataServer: {
    type: Object as PropType<LoyaltyGraphData>,
    required: true,
  },
});

const labels: ComputedRef<string[]> = computed(() => {
  return dateHelpers.getDateList(props.initialDate, props.finalDate);
});

const occasionalAverageData: ComputedRef<number[]> = computed(() => {
  return labels.value.map(label => {
    const loyaltyDetail = props.loyaltyGraphbyDataServer.graphDetails.find(detail => detail.date.includes(label));
    return loyaltyDetail ? loyaltyDetail.occasionalCount : 0;
  });
});

const weeklyAverageData: ComputedRef<number[]> = computed(() => {
  return labels.value.map(label => {
    const loyaltyDetail = props.loyaltyGraphbyDataServer.graphDetails.find(detail => detail.date.includes(label));
    return loyaltyDetail ? loyaltyDetail.weeklyCount : 0;
  });
});

const dailyAverageData: ComputedRef<number[]> = computed(() => {
  return labels.value.map(label => {
    const loyaltyDetail = props.loyaltyGraphbyDataServer.graphDetails.find(detail => detail.date.includes(label));
    return loyaltyDetail ? loyaltyDetail.dailyCount : 0;
  });
});

const firstTimeAverageData: ComputedRef<number[]> = computed(() => {
  return labels.value.map(label => {
    const loyaltyDetail = props.loyaltyGraphbyDataServer.graphDetails.find(detail => detail.date.includes(label));
    return loyaltyDetail ? loyaltyDetail.firstTimeCount : 0;
  });
});

const chartDataAp: ComputedRef<ChartData> = computed(() => ({
  labels: labels.value,
  datasets: [
    {
      label: "Ocasional",
      data: occasionalAverageData.value,
      borderWidth: 2,
      borderColor: colors.primary(),
      backgroundColor: colors.primary(),
      pointBorderColor: colors.primary(),
      tension: 0.4,
    },
    {
      label: "Semanal",
      data: weeklyAverageData.value,
      borderWidth: 2,
      borderColor: colors.warning(),
      backgroundColor: colors.warning(),
      pointBorderColor: colors.warning(),
      tension: 0.4,
    },
    {
      label: "Diario",
      data: dailyAverageData.value,
      borderWidth: 2,
      borderColor: colors.success(),
      backgroundColor: colors.success(),
      pointBorderColor: colors.success(),
      tension: 0.4,
    },
    {
      label: "Primera vez",
      data: firstTimeAverageData.value,
      borderWidth: 2,
      borderColor: colors.pending(),
      backgroundColor: colors.pending(),
      pointBorderColor: colors.pending(),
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
