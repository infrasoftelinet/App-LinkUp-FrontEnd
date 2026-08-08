<template>
  <div class="flex flex-col">
    <div class="flex flex-col mt-1 mb-2">
      <h2 class="text-lg font-semibold">Engagement</h2>
      <hr />
    </div>
    <div class="flex flex-row gap-3 justify-end">
      <label> Tasa promedio de visitas diaria </label>
      <div class="square" :style="`--background-color: ${colors.info()}`"></div>
      <label>{{ engagementbyDataServer.dailyVisitsAverage }}%</label>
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
          <label>6+ Horas: {{ engagementbyDataServer.sixOrMoreHoursAverage }}</label>
        </div>
        <div class="flex flex-row gap-3">
          <div
            class="square"
            :style="`--background-color: ${colors.warning()}`"
          ></div>
          <label>1-6 Horas: {{  engagementbyDataServer.oneToSixHoursAverage }}</label>
        </div>
        <div class="flex flex-row gap-3">
          <div
            class="square"
            :style="`--background-color: ${colors.success()}`"
          ></div>
          <label>20-60 Minutos: {{  engagementbyDataServer.twentyToSixtyMinutesAverage }}</label>
        </div>
        <div class="flex flex-row gap-3">
          <div
            class="square"
            :style="`--background-color: ${colors.pending()}`"
          ></div>
          <label>5-20 Minutos: {{  engagementbyDataServer.fiveToTwentyMinutesAverage }}</label>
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
import { EngagementGraphData } from "../../../../types/PasserbyMerakiReportTypes";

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
  engagementbyDataServer: {
    type: Object as PropType<EngagementGraphData>,
    required: true,
  },
});

const labels: ComputedRef<string[]> = computed(() => {
  return dateHelpers.getDateList(props.initialDate, props.finalDate);
});

const sixOrMoreHoursData: ComputedRef<number[]> = computed(() => {
  return labels.value.map(label => {
    const engagementDetail = props.engagementbyDataServer.graphDetails.find(detail => detail.date.includes(label));
    return engagementDetail ? engagementDetail.sixHoursOrMoreCount : 0;
  });
});

const oneToSixHoursData: ComputedRef<number[]> = computed(() => {
  return labels.value.map(label => {
    const engagementDetail = props.engagementbyDataServer.graphDetails.find(detail => detail.date.includes(label));
    return engagementDetail ? engagementDetail.oneToSixHoursCount : 0;
  });
});

const twentyToSixtyMinutesData: ComputedRef<number[]> = computed(() => {
  return labels.value.map(label => {
    const engagementDetail = props.engagementbyDataServer.graphDetails.find(detail => detail.date.includes(label));
    return engagementDetail ? engagementDetail.twentyToSixtyMinutesCount : 0;
  });
});

const fiveToTwentyMinutesData: ComputedRef<number[]> = computed(() => {
  return labels.value.map(label => {
    const engagementDetail = props.engagementbyDataServer.graphDetails.find(detail => detail.date.includes(label));
    return engagementDetail ? engagementDetail.fiveToTwentyMinutesCount : 0;
  });
});

const chartDataAp: ComputedRef<ChartData> = computed(() => ({
  labels: labels.value,
  datasets: [
    {
      label: "6+ Horas",
      data: sixOrMoreHoursData.value,
      borderWidth: 2,
      borderColor: colors.primary(),
      backgroundColor: colors.primary(),
      pointBorderColor: colors.primary(),
      tension: 0.4,
    },
    {
      label: "1-6 Horas",
      data: oneToSixHoursData.value,
      borderWidth: 2,
      borderColor: colors.warning(),
      backgroundColor: colors.warning(),
      pointBorderColor: colors.warning(),
      tension: 0.4,
    },
    {
      label: "20-60 Minutos",
      data: twentyToSixtyMinutesData.value,
      borderWidth: 2,
      borderColor: colors.success(),
      backgroundColor: colors.success(),
      pointBorderColor: colors.success(),
      tension: 0.4,
    },
    {
      label: "5-20 Minutos",
      data: fiveToTwentyMinutesData.value,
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
