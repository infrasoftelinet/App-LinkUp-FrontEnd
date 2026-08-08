<template>
  <TitlePage> Listado de puntos de accesos por cliente </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <div class="grid grid-cols-12">
      <div class="sm:col-span-12 md:col-span-4 col-span-12 p-2">
        <FormGroup label="Cliente">
          <AppSelect
            :options="companies.map((c) => ({ text: c.name, value: c.id }))"
            v-model="companyId"
            :disabled="loadingCompanies"
          ></AppSelect>
        </FormGroup>
      </div>
      <div class="sm:col-span-12 md:col-span-4 col-span-12 p-2">
        <FormGroup label="Tipo">
          <AppSelect :options="typeOptions" v-model="type"></AppSelect>
        </FormGroup>
      </div>
      <div class="sm:col-span-12 md:col-span-4 col-span-12 p-5">
        <AppButton
          size="md"
          class="mt-1"
          @click="search"
          :disabled="!companyId || loadingConnections"
        >
          <Loader
            color="black"
            type="bars"
            :size="20"
            classIcon="ml-2"
            v-if="loadingConnections"
          />
          <template v-else>
            <Icon name="search" classIcon="mr-1" :width="20" :height="20" />
            Buscar
          </template>
        </AppButton>
      </div>
    </div>
    <div class="grid grid-cols-12">
      <div class="col-span-12">
        <DataTable
          :headers="headers"
          :items="
            reportAccessPointByClient.filter((item) => {
              if (type == TYPE_ALL) {
                return true;
              }
              if (type == TYPE_WITH_CONNECTIONS) {
                return item.countConnection > 0;
              }
              return item.countConnection == 0;
            })
          "
          :loading="loadingReportAccessPointByClient"
          :server-side-mode="false"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// vue
import { Ref, ref } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppSelect from "../../../components/AppSelect.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import DataTable from "../../../components/DataTable.vue";

// hooks
import useCompanies from "../../../hooks/useCompanies";
import useReportTotalAccessPointByClient from "../../../hooks/useReportTotalAccessPointByClient";

// constants
import userRoles from "../../../constants/rolesUser";

// types
import { SelectOptionsProp } from "../../../types/propsInputTypes";

const { userLogged } = useAuthStore();
const companyId: Ref<number | null> = ref(null);
const loadingConnections: Ref<boolean> = ref(false);

const TYPE_ALL = 0;
const TYPE_WITHOUT_CONNECTIONS = 1;
const TYPE_WITH_CONNECTIONS = 2;
const typeOptions: SelectOptionsProp = [
  { text: "Todos", value: TYPE_ALL },
  { text: "Sin Conexión", value: TYPE_WITHOUT_CONNECTIONS },
  { text: "Con Conexión", value: TYPE_WITH_CONNECTIONS },
];
const type: Ref<number> = ref(TYPE_ALL);

const { companies, getCompanies, loadingCompanies } = useCompanies();
const {
  getReportAccessPointByClient,
  loadingReportAccessPointByClient,
  reportAccessPointByClient,
} = useReportTotalAccessPointByClient();

const headers = [
  { text: "Portal cautivo", value: "captivePortal", sortable: false },
  { text: "Punto de acceso", value: "nameAccessPoint", sortable: false },
  { text: "Mac Address", value: "macAddress", sortable: false },
  { text: "Serial", value: "serial", sortable: false },
  { text: "Conexiones", value: "countConnection", sortable: false },
];

const getAll = () => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    getCompanies();
  }
};

const search = () => {
  if (companyId.value) getReportAccessPointByClient(companyId.value);
};

getAll();
</script>
