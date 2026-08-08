<template>
  <div class="grid grid-cols-12 gap-6">
    <div class="col-span-12" v-if="!isSuperAdmin">
      <div class="flex items-center h-10">
        <h2 class="text-lg font-medium truncate mr-5">Reporte General</h2>
      </div>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-2">
      <ReportBox icon="users" class-icon="report-box__icon text-success">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingOnlineUsers"
          />
          <template v-else>{{ onlineUsers }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">Usuarios en linea</div>
        <template #badge>
          <IconAlert
            message="Cantidad total de usuarios que están actualmente conectados y activos en la red. Refleja el tráfico en tiempo real y puede ayudarte a entender el uso de la plataforma en diferentes momentos del día."
          />
        </template>
      </ReportBox>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-2">
      <ReportBox icon="radio" class-icon="report-box__icon text-primary">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingCompanyCounters"
          />
          <template v-else>{{
            companyCounterCurrent.totalDailyConnection
          }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">
          Total de conexiones del día
        </div>
        <template #badge>
          <IconAlert
            message="Cantidad total de conexiones realizadas por los usuarios en el día actual. Incluye todas las sesiones iniciadas desde la medianoche hasta el momento actual, proporcionando una visión del uso diario de la plataforma."
          />
        </template>
      </ReportBox>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-2">
      <ReportBox icon="user-plus" class-icon="report-box__icon text-info">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingCompanyCounters"
          />
          <template v-else>{{ companyCounterCurrent.totalNewUsers }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">Usuarios nuevos</div>
        <template #badge>
          <IconAlert
            message="Cantidad total de nuevos usuarios que se han registrado en la plataforma por primera vez durante el día en curso."
          />
        </template>
      </ReportBox>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-2">
      <ReportBox icon="airplay" class-icon="report-box__icon text-warning">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingCompanyCounters"
          />
          <template v-else>{{
            companyCounterCurrent.totalAccessPointByCaptivePortal
          }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">Total puntos de accesos</div>
        <template #badge>
          <IconAlert
            message="Cantidad total de puntos de acceso registrados en el sistema a través del portal cautivo. Indica cuántos puntos de conexión están disponibles para los usuarios en la red, proporcionando una visión general de la infraestructura."
          />
        </template>
      </ReportBox>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-2">
      <ReportBox icon="wifi" class-icon="report-box__icon text-primary">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingCompanyCounters"
          />
          <template v-else>{{
            companyCounterCurrent.totalLocalities
          }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">Total de localidades</div>
        <template #badge>
          <IconAlert
            message="Cantidad total de localidades registradas en el sistema y asociadas al portal cautivo seleccionado. Indica cuántas localidades están disponibles y asociadas al portal cautivo."
          />
        </template>
      </ReportBox>
    </div>
    <div class="col-span-12 sm:col-span-6 md:col-span-3 xl:col-span-2">
      <ReportBox icon="radio" class-icon="report-box__icon text-success">
        <div class="text-3xl font-medium leading-8 mt-6">
          <Loader
            color="primary"
            type="bars"
            :size="20"
            classIcon="mr-2"
            v-if="loadingCompanyCounters"
          />
          <template v-else>{{
            companyCounterCurrent.totalHistoryConnections
          }}</template>
        </div>
        <div class="text-base text-slate-500 mt-1">
          Total historico de conexiones
        </div>
        <template #badge>
          <IconAlert
            message="Representa el total acumulado de todas las conexiones realizadas en la plataforma desde su inicio. Proporciona una visión completa del uso histórico y del crecimiento de la red a lo largo del tiempo."
          />
        </template>
      </ReportBox>
    </div>
  </div>
</template>
<script lang="ts" setup>
// vue
import { watch } from "vue";

// components
import ReportBox from "../../../components/Boxes/ReportBox.vue";
import Loader from "../../../components/loader/Loader.vue";
import IconAlert from "../../../components/IconAlert.vue";

// hooks
import useDashboardCompanyCounters from "../../../hooks/useDashboardCompanyCounters";
import useOnlineUsers from "../../../hooks/useOnlineUsers";

const {
  companyCounterCurrent,
  companyCounterLast,
  getCompanyCounters,
  loadingCompanyCounters,
} = useDashboardCompanyCounters();
const { getOnlineUsers, loadingOnlineUsers, onlineUsers } = useOnlineUsers();

const props = defineProps({
  isSuperAdmin: {
    type: Boolean,
    default: false,
  },
  portalId: {
    type: Number,
    required: true,
  },
});

const getColorBadge = (current: number, last: number) => {
  if (loadingCompanyCounters) {
    return "primary";
  }
  if (current < last) {
    return "danger";
  }
  if (current == last) {
    return "primary";
  }
  return "success";
};

const getPercentageValue = (current: number, last: number) => {
  if (loadingCompanyCounters.value) {
    return 0;
  }
  if (current == last) {
    return 0;
  }
  if (current > last) {
    return (current * 100) / last;
  }
  const t = (last * 100) / current;
  return t.toFixed(2);
};

const getCounters = () => {
  if (props.portalId > 0) {
    getCompanyCounters(props.portalId);
    getOnlineUsers(props.portalId);
  }
};

const reset = () => {
  companyCounterCurrent.value = {
    totalAccessPointByCaptivePortal: 0,
    totalDailyConnection: 0,
    totalNewUsers: 0,
    totalHistoryConnections: 0,
    totalLocalities: 0,
  };

  companyCounterLast.value = {
    totalAccessPointByCaptivePortal: 0,
    totalDailyConnection: 0,
    totalNewUsers: 0,
    totalHistoryConnections: 0,
    totalLocalities: 0,
  };
};

watch(
  () => props.portalId,
  () => {
    if (props.portalId > 0) {
      getCounters();
    } else {
      reset();
    }
  }
);
</script>
