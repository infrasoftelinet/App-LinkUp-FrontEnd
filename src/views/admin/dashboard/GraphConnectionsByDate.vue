<template>
  <Box class="p-5">
    <div class="flex items-center h-10">
      <h2 class="text-lg font-medium truncate mr-5">Conexiones</h2>
    </div>
    <div class="grid grid-cols-12 gap-6">
      <div class="col-span-12 sm:col-span-12 md:col-span-5">
        <div class="grid grid-cols-12 gap-6">
          <div class="col-span-12 sm:col-span-6">
            <FormGroup label="Desde:">
              <AppInput type="date" v-model="dateInit" />
            </FormGroup>
          </div>
          <div class="col-span-12 sm:col-span-6">
            <FormGroup label="Hasta:">
              <AppInput
                type="date"
                v-model="dateEnd"
                :min="dateInit"
                :max="maxDate"
              />
            </FormGroup>
          </div>
        </div>
      </div>

      <div class="col-span-12 sm:col-span-12 md:col-span-5">
        <div class="grid grid-cols-12 gap-6">
          <div class="col-span-12 sm:col-span-6">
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
                :disabled="
                  loadingLocations || loading || !portalId || !companyId
                "
                @change="handleChangeLocation"
              ></AppSelect>
            </FormGroup>
          </div>
          <div class="col-span-12 sm:col-span-6">
            <FormGroup label="Punto de acceso:">
              <AppSelect
                :showEmptyText="false"
                :disabled="
                  loadingAccessPoints || loading || !locationId || !portalId
                "
                :options="[
                  { text: 'Todos', value: '', selected: true },
                  ...accessPoints.map((ap) => ({
                    text: ap.name,
                    value: ap.id,
                  })),
                ]"
                v-model="accessPoint"
              />
            </FormGroup>
          </div>
        </div>
      </div>
      <div class="col-span-12 sm:col-span-3 md:col-span-2 md:pt-4">
        <AppButton
          class="md:mt-1"
          :disabled="
            loadingAccessPoints ||
            loading ||
            !portalId ||
            !dateEnd ||
            !dateInit ||
            !companyId
          "
          @click="filter"
        >
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingAccessPoints || loading"
          />
          <template v-else>Filtrar</template>
        </AppButton>
      </div>
      <div class="col-span-12" v-if="portalId">
        <div class="report-chart">
          <div class="h-[275px]">
            <Graph
              type="line"
              :chart-data="chartDataAp"
              :options="chartOptionsAp"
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
import { ref, computed, ComputedRef, watch, Ref } from "vue";

// hooks
import useAccessPoints from "../../../hooks/useAccessPoints";

// service
import dashboardService from "../../../services/dashboardService";

// components
import Box from "../../../components/Boxes/Box.vue";
import AppInput from "../../../components/AppInput.vue";
import AppSelect from "../../../components/AppSelect.vue";
import AppButton from "../../../components/AppButton.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import Loader from "../../../components/loader/Loader.vue";
import Graph from "../../../components/graphics/Graph.vue";
import useLocation from "../../../hooks/useLocation";

// types
import { SelectOptionItemProp } from "../../../types/propsInputTypes";
import { ChartData, ChartOptions } from "chart.js";

// helpers
import dateHelpers from "../../../helpers/dateHelpers";
import moment from "moment";
import { Connection } from "../../../types/connectionType";

const props = defineProps({
  portalId: {
    type: Number,
  },
  companyId: {
    type: Number,
    required: true,
  },
});

const rangeMoth = dateHelpers.getDateRangeFromDate(
  dateHelpers.currentDate().subtract(25, "days").format("YYYY-MM-DD"),
  30,
  "days"
);

const dateInit = ref(rangeMoth.dateInit);
const dateEnd = ref(rangeMoth.dateEnd);
const accessPoint = ref("");
const loading = ref(false);
const allConnections: Ref<Connection[]> = ref([]);

const maxDate = computed(() => {
  const d = moment(dateInit.value).add(30, "days");
  return d.format("YYYY-MM-DD");
});

const {
  getAccessPointByLocalityAndCaptivePortal,
  accessPoints,
  loadingAccessPoints,
} = useAccessPoints();

const { locations, getLocations, loadingLocations } = useLocation();
const locationId: Ref<number | string> = ref("");

const labels: Ref<string[]> = ref([]);
const labelsDate: Ref<string[]> = ref([]);
const chartDataAp: Ref<ChartData> = ref({
  labels: labels.value,
  datasets: [],
});

const chartOptionsAp: Ref<ChartOptions> = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
});

const makeLabels = () => {
  labelsDate.value = [];
  const dateI = moment(dateInit.value).subtract(1, "days");
  const dateE = moment(dateEnd.value).add(1, "days");

  const labels: string[] = [];

  while (dateI.format("YYYY-MM-DD") < dateE.format("YYYY-MM-DD")) {
    if (labels.length == 0) {
      labels.push(" ");
    } else {
      labels.push(dateI.format("DD/MM/YYYY"));
    }
    dateI.add(1, "days");
    labelsDate.value.push(dateI.format("YYYY-MM-DD"));
  }
  labels.push(" ");

  return labels;
};

const makeDataConnections = () => {
  const amounts: number[] = [0];

  labelsDate.value.forEach((label) => {
    amounts.push(
      allConnections.value.filter((c) => c.connectionDate == label).length
    );
  });

  return [
    {
      label: "Conexiones",
      data: amounts,
      borderWidth: 2,
      borderColor: "#345aa6",
      backgroundColor: "transparent",
      pointBorderColor: "transparent",
      tension: 0.4,
    },
  ];
};

const makeData = () => {
  labels.value = makeLabels();
  chartDataAp.value.labels = labels.value;
  chartDataAp.value.datasets = makeDataConnections();
};

const filter = async () => {
  if (props.portalId) {
    loading.value = true;
    const response = await dashboardService.getConnectionsByRange(
      props.portalId,
      dateInit.value,
      dateEnd.value,
      accessPoint.value,
      locationId.value ? Number(locationId.value) : undefined
    );
    allConnections.value = response.data.data.map((connection) => {
      return {
        ...connection,
        connectionDate: moment(connection.connectionDate).format("YYYY-MM-DD"),
      };
    });
    makeData();
    loading.value = false;
  }
};

const reset = () => {
  accessPoint.value = "";
  accessPoints.value = [];
  locationId.value = "";
};

const handleChangeCaptivePortal = () => {
  if (props.portalId && props.companyId) {
    filter();
    getLocations(props.companyId);
  } else {
    reset();
  }
};

const handleChangeLocation = () => {
  if (locationId.value && props.portalId) {
    accessPoint.value = "";
    getAccessPointByLocalityAndCaptivePortal(
      Number(locationId.value),
      props.portalId
    );
  }
};

watch(
  () => props.portalId,
  () => {
    if (props.portalId && props.portalId > 0) {
      handleChangeCaptivePortal();
    } else {
      reset();
    }
  }
);
</script>
