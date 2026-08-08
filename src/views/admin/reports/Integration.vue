<template>
  <TitlePage> Ventas por clientes </TitlePage>
  <!-- Filters -->
  <div class="box col-span-12 p-5 mt-1">
    <div class="grid grid-cols-12">
      <div
        class="sm:col-span-12 col-span-12 p-2"
        v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
      >
        <FormGroup label="Cliente">
          <AppSelect
            :options="
              companiesWithIntegrationCustomer.map((c) => ({
                text: c.name,
                value: c.id,
              }))
            "
            v-model="companyId"
            :disabled="loadingCompanies"
            @change="portalId = null"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3 col-span-12"
      >
        <FormGroup label="Portal Cautivo">
          <AppSelect
            :options="
              portalsByCompany.map((p) => ({ text: p.name, value: p.id }))
            "
            v-model="portalId"
            :disabled="loadingPortals || !companyId"
            @change="accessPointId = null"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3 col-span-12"
      >
        <FormGroup label="Punto de acceso">
          <AppSelect
            :options="
              accessPointsByPortal.map((a) => ({ text: a.name, value: a.id }))
            "
            v-model.number="accessPointId"
            empty-text="Todos"
            empty-selected
            :disabled="loadingAccessPoints || !companyId || !portalId"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="sm:col-span-12 col-span-12 md:col-span-12 lg:col-span-4 xl:col-span-4 p-2"
      >
        <div class="grid grid-cols-12">
          <div class="col-span-12 md:col-span-6 px-1">
            <FormGroup label="Desde">
              <AppInput
                v-model="initialDate"
                type="date"
                @change="
                  finalDate < initialDate ? (finalDate = initialDate) : ''
                "
                :max="dateHelpers.currentDateFormated()"
              ></AppInput>
            </FormGroup>
          </div>
          <div class="col-span-12 md:col-span-6 px-1">
            <FormGroup label="Hasta">
              <AppInput
                v-model="finalDate"
                type="date"
                :disabled="!initialDate"
                :min="initialDate"
                :max="dateHelpers.currentDateFormated()"
              ></AppInput>
            </FormGroup>
          </div>
        </div>
      </div>
      <div
        class="p-2 col-span-12 sm:col-span-12 md:col-span-12 xl:mt-5"
        :class="{
          'xl:col-span-3': userLogged?.role == userRoles.ADMIN_ROL,
          'xl:col-span-2': userLogged?.role != userRoles.ADMIN_ROL,
        }"
      >
        <AppButton
          size="md"
          class="mb-1"
          @click="search"
          :disabled="!companyId || !portalId || loadingconnectionsAndPurchases"
        >
          <Loader
            color="black"
            type="bars"
            :size="20"
            classIcon="ml-2"
            v-if="loadingconnectionsAndPurchases"
          />
          <template v-else>
            <Icon name="search" classIcon="mr-1" :width="20" :height="20" />
            Buscar
          </template>
        </AppButton>
      </div>
    </div>
  </div>
  <!-- End Filters -->

  <!-- Stadistic -->
  <TitlePage> Estadísticas </TitlePage>
  <div class="col-span-12 p-5 mt-1">
    <!-- Card totals -->
    <div class="grid grid-cols-12 gap-6">
      <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-3">
        <ReportBox icon="wifi" class-icon="report-box__icon text-success">
          <div class="text-3xl font-medium leading-8 mt-6">
            <Loader
              color="primary"
              type="bars"
              :size="20"
              classIcon="mr-2"
              v-if="loadingconnectionsAndPurchases"
            />
            <template v-else>{{ totalConnections }}</template>
          </div>
          <div class="text-base text-slate-500 mt-1">Total de conexiones</div>
        </ReportBox>
      </div>
      <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-3">
        <ReportBox icon="activity" class-icon="report-box__icon text-info">
          <div class="text-3xl font-medium leading-8 mt-6">
            <Loader
              color="primary"
              type="bars"
              :size="20"
              classIcon="mr-2"
              v-if="loadingconnectionsAndPurchases"
            />
            <template v-else>{{ totalConnectionsWithPurchases }}</template>
          </div>
          <div class="text-base text-slate-500 mt-1">
            Conexiones con compras
          </div>
        </ReportBox>
      </div>
      <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-3">
        <ReportBox icon="shopping-cart" class-icon="report-box__icon text-">
          <div class="text-3xl font-medium leading-8 mt-6">
            <Loader
              color="primary"
              type="bars"
              :size="20"
              classIcon="mr-2"
              v-if="loadingconnectionsAndPurchases"
            />
            <template v-else>{{ totalPurchases }}</template>
          </div>
          <div class="text-base text-slate-500 mt-1">Total de compras</div>
        </ReportBox>
      </div>
      <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-3">
        <ReportBox icon="wifi-off" class-icon="report-box__icon text-danger">
          <div class="text-3xl font-medium leading-8 mt-6">
            <Loader
              color="primary"
              type="bars"
              :size="20"
              classIcon="mr-2"
              v-if="loadingconnectionsAndPurchases"
            />
            <template v-else>{{ totalPurchasesWithoutConnection }}</template>
          </div>
          <div class="text-base text-slate-500 mt-1">
            Compras sin conexiones
          </div>
        </ReportBox>
      </div>
    </div>
    <!-- End card totals -->
    <!-- Graphs -->
    <div
      class="grid grid-cols-12 gap-6 mt-8"
      v-if="connectionsAndPurchases.length > 0"
    >
      <div class="box col-span-12 sm:col-span-12 md:col-span-12 xl:col-span-12">
        <h2 class="text-md font-medium truncate mr-5 text-center mt-3">
          Conexiones/Compras
        </h2>
        <hr
          class="border border-solid w-6/12 border-primary mx-auto bg-primary"
        />
        <div class="report-chart" v-if="!loadingconnectionsAndPurchases">
          <div class="h-[275px]">
            <Graph
              type="pie"
              :chart-data="chartDataPie"
              :options="chartOptions"
              :height="250"
            />
          </div>
        </div>
        <div v-else class="text-center p-20">
          <Loader
            color="primary"
            type="bars"
            :size="35"
            classIcon="m-auto"
            class="m-auto"
          />
        </div>
      </div>
      <!-- <div class="box col-span-12 sm:col-span-6 md:col-span-6 xl:col-span-6">
        <h2 class="text-md font-medium truncate mr-5 text-center mt-3">
          Conexiones/Compras
        </h2>
        <hr
          class="border border-solid w-6/12 border-primary mx-auto bg-primary"
        />
        <div class="report-chart" v-if="!loadingconnectionsAndPurchases">
          <div class="h-[275px]">
            <Graph
              type="bar"
              :chart-data="chartDataByDate"
              :options="chartOptionsBar"
              :height="250"
            />
          </div>
        </div>
        <div v-else class="text-center p-20">
          <Loader
            color="primary"
            type="bars"
            :size="35"
            classIcon="m-auto"
            class="m-auto"
          />
        </div>
      </div> -->
    </div>
    <!-- End graphs -->
  </div>
  <!-- End stadistic -->

  <!-- General report -->
  <TitlePage> Reporte general </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <!-- Datatable -->
    <div class="grip grip-cols-12">
      <DataTable
        :headers="headers"
        :items="connectionsAndPurchases"
        :loading="loadingconnectionsAndPurchases"
        :total="totalconnectionsAndPurchases"
        @change-pagination="getAllConnections"
        ref="dataTable"
        :perPage="50"
        :id="dataTableId"
      >
        <template #item-fullName="{ fullName }">
          {{ decodeString(fullName) }}
        </template>
        <template #item-dni="{ dni }">
          {{ parseDniString(dni) }}
        </template>
        <template #item-totalPurchases="{ purchases }">
          {{ purchases.length }}
        </template>
        <template #item-totalConnections="{ connections }">
          {{ connections.length }}
        </template>
        <template #expand="{ connectionAndPurchases }">
          <table class="table">
            <thead>
              <tr>
                <th class="text-center">Fecha de Conexión</th>
                <th class="text-center">Punto de acceso</th>
                <th class="text-center">Fecha de Compra</th>
                <th class="text-center">Tienda</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in connectionAndPurchases">
                <td class="text-center">
                  <template v-if="item.connectionDate">
                    {{ formatDate(item.connectionDate) }}
                  </template>
                  <template v-else>-</template>
                </td>
                <td class="text-center">
                  <template v-if="item.accessPoint">
                    {{ item.accessPoint }}
                  </template>
                  <template v-else>-</template>
                </td>
                <td class="text-center">
                  <template v-if="item.purchases.length > 0">
                    <template v-for="purchase in item.purchases">
                      {{ formatDate(purchase.date) }} <br />
                    </template>
                  </template>
                  <template v-else>-</template>
                </td>
                <td class="text-center">
                  <template v-if="item.purchases.length > 0">
                    <template v-for="purchase in item.purchases">
                      {{ purchase.location }} <br />
                    </template>
                  </template>
                  <template v-else>-</template>
                </td>
              </tr>
            </tbody>
          </table>
        </template>
      </DataTable>
    </div>
    <!-- End datatable-->
  </div>
  <!-- End general report -->
</template>
<script lang="ts" setup>
// vue
import { computed, Ref, ref, onMounted, ComputedRef } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppSelect from "../../../components/AppSelect.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import AppInput from "../../../components/AppInput.vue";
import Loader from "../../../components/loader/Loader.vue";
import DataTable from "../../../components/DataTable.vue";
import ReportBox from "../../../components/Boxes/ReportBox.vue";
import Graph from "../../../components/graphics/Graph.vue";

// services
import CompanyService from "../../../services/companyServices";

// hooks
import useCompanies from "../../../hooks/useCompanies";
import useUser from "../../../hooks/useUser";
import usePortals from "../../../hooks/usePortals";
import useAccessPoints from "../../../hooks/useAccessPoints";
import useConnectionsAndPurchaseIntegrationReport from "../../../hooks/useIntegrationReport";

// utils
import notifications from "../../../utils/notificationsUtils";
import { formatDate } from "../../../helpers/formatDate";
import dateHelpers from "../../../helpers/dateHelpers";

// types
import type { Header } from "vue3-easy-data-table";
import { ChartData, ChartOptions } from "chart.js";

// helpers
import { parseDniString, decodeString } from "../../../helpers/functions";

// constants
import userRoles from "../../../constants/rolesUser";
import { CUSTOMER_INTEGRATION_LOCATEL } from "../../../constants/customerIntegration";
import colors from "../../../constants/colors";
import moment from "moment";

const dataTable: Ref<any> = ref(null);
const dataTableId = "report-integration-table";
const { userLogged } = useAuthStore();
const companyId: Ref<number | null> = ref(null);
const portalId: Ref<number | null> = ref(null);
const accessPointId: Ref<number | null> = ref(null);
const initialDate = ref(dateHelpers.currentDate().format("YYYY-MM-DD"));
const finalDate = ref(dateHelpers.currentDate().format("YYYY-MM-DD"));
const totalConnections: Ref<number> = ref(0);
const totalPurchases: Ref<number> = ref(0);
const totalConnectionsWithPurchases: Ref<number> = ref(0);
const totalPurchasesWithoutConnection: Ref<number> = ref(0);
const chartDataPie: ComputedRef<ChartData> = computed(() => {
  return {
    labels: [
      "Conexiones",
      "Compras",
      "Conexiones con compras",
      "Compras sin conexiones",
    ],
    datasets: [
      {
        backgroundColor: [
          colors.success(),
          colors.primary(),
          colors.info(),
          colors.danger(),
        ],
        data: [
          totalConnections.value,
          totalPurchases.value,
          totalConnectionsWithPurchases.value,
          totalPurchasesWithoutConnection.value,
        ],
      },
    ],
  };
});

const chartOptions: Ref<ChartOptions> = ref({
  responsive: true,
  maintainAspectRatio: false,
});

const chartOptionsBar: Ref<ChartOptions> = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
});

const chartDataByDate: Ref<ChartData> = ref({
  labels: [],
  datasets: [
    {
      label: "Conexiones",
      data: [],
      borderWidth: 0.5,
      borderColor: "#3e3f3d",
      backgroundColor: "#3e3f3d",
      pointBorderColor: "transparent",
      tension: 0.4,
    },
    {
      label: "Compras",
      data: [],
      borderWidth: 0.5,
      borderColor: "#84cc16",
      backgroundColor: "#84cc16",
      pointBorderColor: "transparent",
      tension: 0.4,
    },
  ],
});

const { user, getUser } = useUser();
const { companies, getCompanies, loadingCompanies } = useCompanies();
const { accessPoints, getAccessPoints, loadingAccessPoints } =
  useAccessPoints();
const { portals, getPortals, loadingPortals } = usePortals();
const {
  loadingconnectionsAndPurchases,
  connectionsAndPurchases,
  getConnectionsAndPurchases,
  totalconnectionsAndPurchases,
} = useConnectionsAndPurchaseIntegrationReport();

const headers: Header[] = [
  { text: "Identificación", value: "dni", sortable: false },
  { text: "Nombre", value: "fullName", sortable: false },
  { text: "Total de Compras", value: "totalPurchases", sortable: false },
  { text: "Total de conexiones", value: "totalConnections", sortable: false },
];

const portalsByCompany = computed(() => {
  return portals.value.filter((p) => p.company.id == companyId.value);
});

const accessPointsByPortal = computed(() => {
  return accessPoints.value.filter(
    (a) => a.captivePortal?.id == portalId.value
  );
});

const companiesWithIntegrationCustomer = computed(() => {
  return companies.value.filter(
    (c) => c.integrationCustomer == CUSTOMER_INTEGRATION_LOCATEL
  );
});

const setColorToTrTable = (indexes: number[]) => {
  const datatableHtml = document.getElementById(dataTableId);
  const tbody = datatableHtml?.querySelector("tbody");
  const trs = tbody?.querySelectorAll("tr");
  trs?.forEach((tr, index) => {
    if (indexes.includes(index)) {
      const tds = tr.querySelectorAll("td");
      tds.forEach((td) => {
        td.style.backgroundColor = colors.success(0.3);
      });
    } else {
      const tds = tr.querySelectorAll("td");
      tds.forEach((td) => {
        td.style.backgroundColor = "transparent";
      });
    }
  });
};

const getAllConnections = async (page = 1, perPage = 10) => {
  if (companyId.value && portalId.value) {
    totalConnections.value = 0;
    totalConnectionsWithPurchases.value = 0;
    totalPurchases.value = 0;
    totalPurchasesWithoutConnection.value = 0;
    chartDataByDate.value.labels = [];
    chartDataByDate.value.datasets[0].data = [];
    chartDataByDate.value.datasets[1].data = [];
    await getConnectionsAndPurchases(
      companyId.value,
      portalId.value,
      initialDate.value,
      finalDate.value,
      page,
      perPage,
      accessPointId.value
    );

    let dateLabels: string[] = [];
    const trIndexesSuccess: number[] = [];
    connectionsAndPurchases.value.forEach((connection, index) => {
      connection.connectionAndPurchases.forEach((connectionPurchase) => {
        if (connectionPurchase.connectionDate) {
          totalConnections.value += 1;
          if (connectionPurchase.purchases.length > 0) {
            totalConnectionsWithPurchases.value += 1;
            trIndexesSuccess.push(index);
          }
          dateLabels.push(connectionPurchase.connectionDate);
        } else {
          if (connectionPurchase.purchases.length > 0) {
            totalPurchasesWithoutConnection.value +=
              connectionPurchase.purchases.length;
          }
        }

        if (connectionPurchase.purchases.length > 0) {
          totalPurchases.value += connectionPurchase.purchases.length;
        }

        connectionPurchase.purchases.forEach((purchase) => {
          dateLabels.push(purchase.date);
        });
      });
    });

    dateLabels = dateLabels.map((item) => item.split(" ")[0]).sort();
    const listConnections: number[] = [];
    const listPurchases: number[] = [];
    dateLabels.forEach((dateString, index) => {
      const dateMoment = moment(dateString);
      const dateFormatted = formatDate(dateString, false);
      let countConnections = 0;
      let countPurchases = 0;
      // validate dateString isn't in chartDataByDate.labels
      if (!chartDataByDate.value.labels?.includes(dateFormatted)) {
        chartDataByDate.value.labels?.push(dateFormatted);
        connectionsAndPurchases.value.forEach((connection) => {
          connection.connections.forEach((itemConnection) => {
            const dateConnection = moment(itemConnection.connectionDate);
            if (dateConnection.isSame(dateMoment, "day")) {
              countConnections++;
            }
          });
          connection.connectionAndPurchases.forEach(
            (connectionAndPurchaseItem) => {
              connectionAndPurchaseItem.purchases.forEach((purchase) => {
                const datePurchase = moment(purchase.date);
                if (datePurchase.isSame(dateMoment, "day")) {
                  countPurchases++;
                }
              });
            }
          );
        });
        listConnections.push(countConnections);
        listPurchases.push(countPurchases);
      }
    });

    chartDataByDate.value.datasets[0].data = [...listConnections];
    chartDataByDate.value.datasets[1].data = [...listPurchases];
    setTimeout(() => {
      setColorToTrTable(trIndexesSuccess);
    }, 300);
  } else {
    notifications.error("Debe seleccionar una empresa y un portal.");
  }
};

const search = async () => {
  getAllConnections(1, 50);
};

const getAll = () => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    getCompanies();
  }
  getPortals(1, 100000);
  getAccessPoints(1, 100000);
};

onMounted(async () => {
  if (userLogged?.role != userRoles.ADMIN_ROL) {
    await getUser(Number(userLogged?.id));
    if (user.value.company) {
      companyId.value = user.value.company?.id;
      const companyUser = await CompanyService.company(companyId.value);
      companies.value.push(companyUser.data.data);
    }
  }
  getAll();
});
</script>
