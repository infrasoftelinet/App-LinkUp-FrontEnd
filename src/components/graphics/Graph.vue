<template>
  <Line
    v-if="type == 'line'"
    :chart-options="options"
    :chart-data="chartData"
    :width="width"
    :chartId="chartId"
    :height="height"
    :cssClasses="cssClasses"
  />
  <Pie
    v-if="type == 'pie'"
    :chart-options="options"
    :chart-data="chartData"
    :width="width"
    :chartId="chartId"
    :height="height"
    :cssClasses="cssClasses"
  />

  <Bar
    v-if="type == 'bar'"
    :chart-options="options"
    :chart-data="chartData"
    :width="width"
    :chartId="chartId"
    :height="height"
    :cssClasses="cssClasses"
  />
</template>
<script lang="ts" setup>
// vue
import { PropType } from "vue";

// types
import { ChartData, ChartOptions, DefaultDataPoint } from "chart.js"

// chart
import { Line, Pie, Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement
} from "chart.js";
ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement
);

const props = defineProps({
  type: {
    type: String as PropType<'line'|'pie'|'bar'>,
    required: true
  },
  chartData: {
    type: Object as PropType<any>,
    required: true,
  },
  options: {
    type: Object as PropType<ChartOptions>,
    required: true,
  },
  chartId: {
    type: String,
  },
  width: {
    type: Number,
    default: 400,
  },
  height: {
    type: Number,
    default: 400,
  },
  cssClasses: {
    default: "",
    type: String,
  },
});

</script>
