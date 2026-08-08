<template>
  <div class="grid grid-cols-12 gap-6 mt-5">
    <div class="col-span-12">
      <div class="flex items-center h-10">
        <h2 class="text-lg font-medium truncate mr-5">Reporte General</h2>
      </div>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-3">
      <ReportBox icon="users" class-icon="report-box__icon text-success">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingDashboardAdminCounter"
          />
          <template v-else>{{ totalCompanies }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">Total de clientes</div>
      </ReportBox>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-3">
      <ReportBox icon="layout" class-icon="report-box__icon text-primary">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingDashboardAdminCounter"
          />
          <template v-else>{{ totalCaptivePortal }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">Total portales cautivos</div>
      </ReportBox>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-3">
      <ReportBox icon="airplay" class-icon="report-box__icon text-info">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingDashboardAdminCounter"
          />
          <template v-else>{{ totalAccessPoint }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">Total puntos de accesos</div>
      </ReportBox>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-3">
      <ReportBox icon="radio" class-icon="report-box__icon text-warning">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingDashboardAdminCounter"
          />
          <template v-else>{{ totalConnections }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">Total conexiones</div>
      </ReportBox>
    </div>
  </div>
</template>
<script lang="ts" setup>
// vue
import { onMounted } from "vue";

// components
import ReportBox from "../../../components/Boxes/ReportBox.vue";
import Loader from "../../../components/loader/Loader.vue";

// hooks
import useDashboardAdminCounters from "../../../hooks/useDashboardAdminCounter";

const {
  totalAccessPoint,
  totalCompanies,
  totalCaptivePortal,
  totalConnections,
  loadingDashboardAdminCounter,
  getDashboardAdminCounterGeneral,
} = useDashboardAdminCounters();

onMounted(() => {
  getDashboardAdminCounterGeneral();
});
</script>
