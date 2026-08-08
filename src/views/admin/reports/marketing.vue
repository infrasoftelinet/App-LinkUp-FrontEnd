<template>
  <TitlePage> Portal Cautivo </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <div class="grid grid-cols-12">
      <div
        class="sm:col-span-12 col-span-12 p-2"
        v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
      >
        <FormGroup label="Cliente">
          <AppSelect
            :options="companies.map((c) => ({ text: c.name, value: c.id }))"
            v-model="companyId"
            :disabled="loadingCompanies"
            @change="handleChangeCompany"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 col-span-12"
      >
        <FormGroup label="Portal Cautivo">
          <AppSelect
            :options="
              portalsByCompany.map((p) => ({ text: p.name, value: p.id }))
            "
            v-model="portalId"
            :disabled="loadingPortals || !companyId"
            @change="handleChangeCaptivePortal"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 col-span-12"
      >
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
            :disabled="loadingLocations || !companyId || !portalId"
            @change="handleChangeLocation"
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 col-span-12"
      >
        <FormGroup label="Punto de acceso">
          <AppSelect
            :options="accessPoints.map((a) => ({ text: a.name, value: a.id }))"
            v-model.number="accessPointId"
            empty-text="Todos"
            empty-selected
            :disabled="
              loadingAccessPoints || !companyId || !portalId || !locationId
            "
          ></AppSelect>
        </FormGroup>
      </div>
      <div
        class="sm:col-span-12 col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 p-2"
      >
        <FormGroup label="Desde">
          <AppInput
            v-model="initialDate"
            type="date"
            @change="finalDate < initialDate ? (finalDate = initialDate) : ''"
            :max="dateHelpers.currentDateFormated()"
          ></AppInput>
        </FormGroup>
      </div>
      <div
        class="sm:col-span-12 col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 p-2"
      >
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
      <div
        class="sm:col-span-12 col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 p-2"
      >
        <FormGroup label="Mac Cliente">
          <AppInput v-model="macClient" type="text" name="macClient" />
        </FormGroup>
      </div>
      <div
        class="p-2 col-span-12 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 md:pt-7"
      >
        <AppButton
          size="md"
          class="mb-1"
          @click="search"
          :disabled="!companyId || !portalId || loadingConnections"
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
        <BtnExportExcelConnections
          size="md"
          class="mb-1 ml-2"
          color="success"
          :disabled="!companyId || !portalId || connections.length <= 0"
          :total-connections="totalConnections"
          :company-id="Number(companyId)"
          :access-point-id="accessPointId"
          :portal-id="Number(portalId)"
          :initial-date="initialDate"
          :final-date="finalDate"
          :file-name="getFileNameExcel()"
          :headers="headers.filter((h) => h.value != 'actions')"
          :portal-selected="portalSelected"
          :access-points="accessPoints"
          :locationId="locationId ? Number(locationId) : 0"
          type-report="captive-portal"
          with-details
        >
          <Icon name="file-text" classIcon="mr-1" :width="20" :height="20" />
          Exportar
        </BtnExportExcelConnections>
      </div>
    </div>
    <DataTable
      :headers="headers"
      :items="connections"
      :loading="loadingConnections"
      :total="totalConnections"
      @change-pagination="getAllConnections"
      v-if="headers.length > 0 && connections.length > 0"
    >
      <template #item-connectionDate="{ connectionDate }">
        {{ formatDate(connectionDate) }}
      </template>
      <template #item-portal>
        {{ portalSelected ? portalSelected.name : "" }}
      </template>
      <template #item-accessPoint="{ accessPointId }">
        {{ getAccessPointsName(accessPointId) }}
      </template>
      <template #item-apMacAddress="{ accessPointId }">
        {{ getMacAccessPoints(accessPointId) }}
      </template>
      <template
        v-for="field in portalSelected?.fields"
        #[`${getColumnValue(field.label)}`]="{ connectionDetail }"
      >
        <template
          v-if="getTypeText(field.fieldTypeId, fieldTypes) == FIELD_TYPES.DNI"
        >
          {{ parseDniString(getValueField(connectionDetail, field)) }}
        </template>
        <template v-else>
          {{ decodeString(getValueField(connectionDetail, field)) }}
        </template>
      </template>
      <template
        v-for="field in portalSelected?.fields"
        #[`${getHeaderValue(field.label)}`]="{ connectionDetail }"
      >
        {{ field.label }}
        <template
          v-if="
            getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.SELECT ||
            getTypeText(field.fieldTypeId, fieldTypes) === FIELD_TYPES.CHECK
          "
        >
          <AppButton
            size="sm"
            class="ml-3"
            @click="getStatisticsByField(field.id)"
          >
            <Icon name="activity" :width="15" :height="15" />
          </AppButton>
        </template>
      </template>

      <template #header-deviceType>
        Dispositivo
        <template v-if="connections.length > 0">
          <AppButton
            size="sm"
            class="ml-3"
            @click="getStatisticsByTech(DEVICE_TYPE)"
          >
            <Icon name="activity" :width="15" :height="15" />
          </AppButton>
        </template>
      </template>
      <template #header-operatingSystem>
        Sistema Operativo
        <template v-if="connections.length > 0">
          <AppButton
            size="sm"
            class="ml-3"
            @click="getStatisticsByTech(OPERATING_SYSTEM)"
          >
            <Icon name="activity" :width="15" :height="15" />
          </AppButton>
        </template>
      </template>
      <template #header-browserName>
        Navegador
        <template v-if="connections.length > 0">
          <AppButton
            size="sm"
            class="ml-3"
            @click="getStatisticsByTech(BROWSER)"
          >
            <Icon name="activity" :width="15" :height="15" />
          </AppButton>
        </template>
      </template>

      <template #item-actions="{ connectionDetail, userMacAddress }">
        <div class="table-actions">
          <AppButton
            size="sm"
            color="primary"
            title="Mostrar información del cliente"
            @click="showInformationUser(connectionDetail, userMacAddress)"
            v-if="
              companySelected?.integrationCustomer &&
              companySelected.integrationCustomer > 0 &&
              companySelected.integrationCustomer ==
                CUSTOMER_INTEGRATION_LOCATEL
            "
          >
            <Icon name="user" :width="18" :height="18" />
          </AppButton>

          <a
            href="javascript:void(0)"
            title="Ver detalle de conexiones"
            class="text-info table-action-item"
            @click="showConnectionDetails(userMacAddress)"
          >
            <Icon name="wifi" :width="18" :height="18" class-icon="mr-1" />
            Ver detalle
          </a>
          <a
            href="javascript:void(0)"
            title="Ver detalle de conexiones por localidad"
            class="text-warning table-action-item"
            @click="showConnectionDetailsByLocation(userMacAddress)"
          >
            <Icon name="bar-chart" :width="20" :height="20" class-icon="mr-1" />
            Conexiones por localidad
          </a>
        </div>
      </template>
    </DataTable>
  </div>
  <Modal
    v-model="showModalStatistic"
    hide-footer
    title="Estadísticas"
    @hide="showModalStatistic = false"
  >
    <StatisticByField
      :access-point-id="accessPointId"
      :field-id="Number(fieldSelected)"
      :portal-id="Number(portalId)"
      :initial-date="initialDate"
      :final-date="finalDate"
    />
  </Modal>
  <Modal
    v-model="showModalUserInformation"
    hide-footer
    title="Información detallada de usuario"
    @hide="showModalUserInformation = false"
    size="xl"
  >
    <template
      v-if="loadingUserInformation || loadingTotalAndLastDateConnection"
    >
      <div class="grid grid-cols-12">
        <div class="col-span-12 flex justify-center items-center">
          <Loader color="black" type="circles" :size="20" classIcon="ml-2" />
        </div>
      </div>
    </template>
    <template v-else>
      <template
        v-if="
          companySelected?.integrationCustomer == CUSTOMER_INTEGRATION_LOCATEL
        "
      >
        <div class="grid grid-cols-12">
          <!--- Linkup information -->
          <div class="col-span-12 mb-5">
            <div class="grid grid-cols-12">
              <div class="col-span-12 flex justify-center items-center">
                <h2 class="font-semibold text-xl text-primary mb-3">
                  Última Información del usuario en Linkup.
                </h2>
              </div>
              <div class="col-span-12">
                <div class="grid grid-cols-12">
                  <div
                    class="col-span-4 my-2"
                    v-for="connection in connectionDetailSelected"
                  >
                    <label class="font-semibold text-primary"
                      >{{ connection.field.label }}:</label
                    >
                    {{ connection.valueField }}
                  </div>
                </div>
              </div>
              <div class="col-span-12">
                <div class="grid grid-cols-12">
                  <div class="col-span-6 p-2">
                    <ReportBox
                      icon="file-text"
                      class-icon="report-box__icon text-success"
                    >
                      <div class="text-2xl font-medium leading-8 mt-6">
                        {{ totalConnectionsByMac }}
                      </div>
                      <div class="text-base text-slate-500 mt-1">
                        Total de conexiones
                      </div>
                    </ReportBox>
                  </div>
                  <div class="col-span-6 p-2">
                    <ReportBox
                      icon="users"
                      class-icon="report-box__icon text-success"
                    >
                      <div class="text-2xl font-medium leading-8 mt-6">
                        {{
                          lastConnectionDateByMac
                            ? moment(lastConnectionDateByMac).format(
                                "DD/MM/YYYY H:mm:ss"
                              )
                            : "-"
                        }}
                      </div>
                      <div class="text-base text-slate-500 mt-1">
                        Ultima conexión
                      </div>
                    </ReportBox>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!--- End Linkup information -->

          <!--- Locatel information -->
          <div class="col-span-12 mt-5">
            <div class="grid grid-cols-12">
              <div class="col-span-12 flex justify-center items-center">
                <h2 class="font-semibold text-xl text-primary mb-3">
                  Información del usuario en locatel.
                </h2>
              </div>
              <div class="col-span-12">
                <div class="grid grid-cols-12">
                  <div class="col-span-4 my-2">
                    <label class="font-semibold text-primary"
                      >Identificación:</label
                    >
                    {{ userIntegration?.dni ?? "-" }}
                  </div>
                  <div class="col-span-4">
                    <label class="font-semibold text-primary"
                      >Nombre completo:</label
                    >
                    {{ userIntegration?.firstName ?? "-" }}
                    {{ userIntegration?.lastName ?? "-" }}
                  </div>
                  <div class="col-span-4">
                    <label class="font-semibold text-primary">Correo:</label>
                    {{ userIntegration?.email ?? "-" }}
                  </div>
                  <div class="col-span-4">
                    <label class="font-semibold text-primary">Teléfono:</label>
                    {{ userIntegration?.phoneNumber ?? "-" }}
                  </div>
                  <div class="col-span-4">
                    <label class="font-semibold text-primary">Dirección:</label>
                    {{ userIntegration?.address ?? "-" }}
                  </div>
                  <div class="col-span-4">
                    <label class="font-semibold text-primary">Ciudad:</label>
                    {{ userIntegration?.city ?? "-" }}
                  </div>
                </div>
              </div>
              <div class="col-span-12">
                <div class="grid grid-cols-12">
                  <div class="col-span-4 p-2">
                    <ReportBox
                      icon="file-text"
                      class-icon="report-box__icon text-success"
                    >
                      <div class="text-2xl font-medium leading-8 mt-6">
                        {{ userIntegration?.totalVisits ?? "-" }}
                      </div>
                      <div class="text-base text-slate-500 mt-1">
                        Total de Facturaciones
                      </div>
                    </ReportBox>
                  </div>
                  <div class="col-span-4 p-2">
                    <ReportBox
                      icon="activity"
                      class-icon="report-box__icon text-success"
                    >
                      <div class="text-2xl font-medium leading-8 mt-6">
                        {{ userIntegration?.totalSales ?? "-" }}
                      </div>
                      <div class="text-base text-slate-500 mt-1">
                        Monto total de ventas
                      </div>
                    </ReportBox>
                  </div>
                  <div class="col-span-4 p-2">
                    <ReportBox
                      icon="users"
                      class-icon="report-box__icon text-success"
                    >
                      <div class="text-2xl font-medium leading-8 mt-6">
                        {{
                          userIntegration?.lastVisit
                            ? moment(userIntegration?.lastVisit).format(
                                "DD/MM/YYYY H:mm:ss"
                              )
                            : "-"
                        }}
                      </div>
                      <div class="text-base text-slate-500 mt-1">
                        Última Facturación
                      </div>
                    </ReportBox>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!--- End Locatel information -->

          <!--- Top products -->
          <div class="col-span-12 mt-5">
            <div class="grid grid-cols-12">
              <div class="col-span-12 flex justify-center items-center">
                <h2 class="font-semibold text-xl text-primary mb-2 mt-5">
                  Top de productos más comprados.
                </h2>
              </div>
              <div class="col-span-12">
                <table class="w-full table">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Descripción</th>
                      <th>Cantidad</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="item in userIntegration?.topProducts"
                      v-if="
                        userIntegration?.topProducts &&
                        userIntegration.topProducts.length > 0
                      "
                    >
                      <td>
                        {{ item.code }}
                      </td>
                      <td>
                        {{ item.description }}
                      </td>
                      <td>
                        {{ item.count }}
                      </td>
                    </tr>
                    <tr v-else>
                      <td colspan="3">No se encontraron resultados</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <!--- End Top products -->
        </div>
      </template>
    </template>
  </Modal>
  <Modal
    v-model="showModalStatisticByTech"
    hide-footer
    title="Estadísticas"
    @hide="showModalStatisticByTech = false"
  >
    <StatisticByTech
      :captive-portal-id="Number(portalId)"
      :access-point-id="accessPointId"
      :locality-id="Number(locationId)"
      :initial-date="initialDate"
      :final-date="finalDate"
      :graph-option="graphOption"
      :client-mac="macClientSelected"
    />
  </Modal>
  <Modal
    v-model="showModalConnectionDetails"
    hide-footer
    title="Información de conexiones de usuario"
    size="xxl"
  >
    <TableConnections
      :company-id="companyId"
      :portal-id="portalId"
      :access-point-id="accessPointId"
      :final-date="finalDate"
      :initial-date="initialDate"
      :location-id="Number(locationId)"
      :mac-client="macClientSelected"
      v-if="showModalConnectionDetails"
    />
  </Modal>
</template>
<script lang="ts" setup>
// vue
import { computed, Ref, ref, onMounted, ComputedRef } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import DataTable from "../../../components/DataTable.vue";
import AppSelect from "../../../components/AppSelect.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppInput from "../../../components/AppInput.vue";
import BtnExportExcelConnections from "../connections/BtnExportExcelConnections.vue";
import StatisticByField from "../connections/StatisticByField.vue";
import Loader from "../../../components/loader/Loader.vue";
import Modal from "../../../components/Modal.vue";
import ReportBox from "../../../components/Boxes/ReportBox.vue";
import StatisticByTech from "../connections/StatisticByTech.vue";
import TableConnections from "./TableConnections.vue";

// types
import type { Header } from "vue3-easy-data-table";
import { Portal } from "../../../types/portalTypes";
import { ConnectionDetail } from "../../../types/connectionType";
import { FieldPortal } from "../../../types/fieldTypes";

// hooks
import useCompanies from "../../../hooks/useCompanies";
import usePortals from "../../../hooks/usePortals";
import useAccessPoints from "../../../hooks/useAccessPoints";
import useConnectionsReport from "../../../hooks/useConnectionsReport";
import useUser from "../../../hooks/useUser";
import useFieldTypes from "../../../hooks/useFieldTypes";
import useUserInformationIntegration from "../../../hooks/useUserinformationIntegration";
import useTotalAndLastDateConnection from "../../../hooks/useTotalAndLastDateConnectionByMac";
import useLocation from "../../../hooks/useLocation";

// services
import CompanyService from "../../../services/companyServices";

// utils
import notifications from "../../../utils/notificationsUtils";
import { formatDate } from "../../../helpers/formatDate";
import dateHelpers from "../../../helpers/dateHelpers";
import { getTypeText } from "../../../helpers/fieldTypes";
import { createHeaderName, getValueField } from "../../../utils/connections";
import moment from "moment";

// constants
import userRoles from "../../../constants/rolesUser";
import { FIELD_TYPES } from "../../../constants/fieldTypes";
import rolesUser from "../../../constants/rolesUser";
import { CUSTOMER_INTEGRATION_LOCATEL } from "../../../constants/customerIntegration";
import {
  DEVICE_TYPE,
  BROWSER,
  OPERATING_SYSTEM,
  LOCALITY,
} from "../../../constants/techOptions";

// helpers
import { parseDniString, decodeString } from "../../../helpers/functions";

const { userLogged } = useAuthStore();
const companyId: Ref<number | null> = ref(null);
const portalId: Ref<number | null> = ref(null);
const accessPointId: Ref<number | null> = ref(null);
const initialDate = ref(dateHelpers.currentDate().format("YYYY-MM-DD"));
const finalDate = ref(dateHelpers.currentDate().format("YYYY-MM-DD"));
const showModalUserInformation = ref(false);
const { user, getUser } = useUser();
const macClient: Ref<string> = ref("");
const macClientSelected = ref("");
const showModalConnectionDetails = ref(false);

const { locations, getLocations, loadingLocations } = useLocation();
const locationId: Ref<number | string> = ref("");

//  user integration info
const { loadingUserInformation, userIntegration, getUserInformation } =
  useUserInformationIntegration();
const {
  totalConnectionsByMac,
  lastConnectionDateByMac,
  loadingTotalAndLastDateConnection,
  getTotalAndLastDateConnection,
} = useTotalAndLastDateConnection();

const connectionDetailSelected: Ref<ConnectionDetail[]> = ref([]);

const { companies, getCompanies, loadingCompanies } = useCompanies();
const { portals, getPortals, loadingPortals } = usePortals();
const portalsByCompany = computed(() => {
  return portals.value.filter((p) => p.company.id == companyId.value);
});
const {
  accessPoints,
  getAccessPointByLocalityAndCaptivePortal,
  loadingAccessPoints,
} = useAccessPoints();

const { connections, getConnections, loadingConnections, totalConnections } =
  useConnectionsReport();

const { getFieldTypes, fieldTypes } = useFieldTypes();
getFieldTypes();

const companySelected = computed(() => {
  return companies.value.find((c) => c.id == companyId.value);
});

const showModalStatisticByTech = ref(false);
const graphOption: Ref<
  | typeof DEVICE_TYPE
  | typeof BROWSER
  | typeof OPERATING_SYSTEM
  | typeof LOCALITY
> = ref(DEVICE_TYPE);

const getAccessPointsName = (accessPointId: number) => {
  if (accessPoints.value.length > 0) {
    const ap = accessPoints.value.find((a) => a.id == accessPointId);
    if (ap) {
      return ap.name;
    }
  }
  return "";
};

const getMacAccessPoints = (accessPointId: number) => {
  if (accessPoints.value.length > 0) {
    const ap = accessPoints.value.find((a) => a.id == accessPointId);
    if (ap) {
      return ap.macAddress;
    }
  }
  return "";
};

const portalSelected: ComputedRef<Portal | null> = computed(() => {
  if (portalId.value) {
    const p = portals.value.find((p) => p.id == portalId.value);
    if (p) {
      return p;
    }
  }
  return null;
});

const headers = computed(() => {
  const headers: Header[] = [];
  const portalHeaders: Header[] = [];
  // Se incluye las columnas del Portal cautivo
  if (portalSelected.value) {
    const { fields } = portalSelected.value;
    fields.forEach((f) => {
      portalHeaders.push({
        text: f.label,
        value: createHeaderName(f.label),
        sortable:
          getTypeText(f.fieldTypeId, fieldTypes.value) === FIELD_TYPES.SELECT ||
          getTypeText(f.fieldTypeId, fieldTypes.value) === FIELD_TYPES.CHECK
            ? false
            : true,
      });
    });
  }
  headers.push(...portalHeaders.map((h) => h));
  const header_extra = [
    { text: "Dispositivo", value: "deviceType", sortable: false },
    { text: "Sistema Operativo", value: "operatingSystem", sortable: false },
    { text: "Navegador", value: "browserName", sortable: false },
    { text: "Mac Address", value: "userMacAddress", sortable: false },
    { text: "Fecha Ult. Conexión", value: "connectionDate", sortable: false },
    { text: "Total de conexiones", value: "connectionsCount", sortable: false },
  ];
  headers.push(...header_extra.map((h) => h));
  headers.push({
    text: "Acciones",
    value: "actions",
    sortable: false,
    width: 300,
  });

  return headers;
});

const getAllConnections = (page = 1, perPage = 10) => {
  const localityId = locationId.value ? Number(locationId.value) : null;
  getConnections(
    Number(companyId.value),
    Number(portalId.value),
    accessPointId.value,
    initialDate.value,
    finalDate.value,
    page,
    perPage,
    localityId,
    "connectionDate",
    "desc",
    macClient.value
  );
};

const search = () => {
  if (!companyId.value) {
    return notifications.error("Debe selecionar un cliente.");
  }
  if (!portalId.value && !accessPointId.value) {
    return notifications.error(
      "Debe seleccionar un portal cautivo o un punto de acceso para continuar."
    );
  }
  getAllConnections();
};

const getAll = () => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    getCompanies();
  }
  getPortals(1, 100000);
};

const showModalStatistic = ref(false);
const fieldSelected: Ref<number | null> = ref(null);
const getStatisticsByField = (fieldId: number) => {
  fieldSelected.value = fieldId;
  showModalStatistic.value = true;
};

const getFileNameExcel = (): string => {
  let filename = "";
  if (userLogged?.role?.id == rolesUser.ADMIN_ROL.id) {
    filename +=
      "Cliente " +
      companies.value.find((c) => Number(c.id) == Number(companyId.value))
        ?.name;
    filename += ", ";
  }

  filename += "Portal " + portalSelected.value?.name + ", ";

  if (accessPointId.value && accessPointId.value > 0) {
    filename += "AP ";
    filename +=
      accessPoints.value.find(
        (a) => Number(a.id) == Number(accessPointId.value)
      )?.name + ", ";
  } else {
    filename += "AP Todos, ";
  }

  filename += "Desde " + initialDate.value + " ";
  filename += "Hasta " + finalDate.value;
  return filename;
};

const getColumnValue = (label: string) => {
  return `item-${createHeaderName(label)}`;
};

const getHeaderValue = (label: string) => {
  return `header-${createHeaderName(label)}`;
};

const showInformationUser = (
  connectionDetail: ConnectionDetail[],
  userMacAddress: string
) => {
  if (portalSelected.value) {
    // find field with type dni
    const fieldTypeDni = fieldTypes.value.find(
      (field) => field.name == FIELD_TYPES.DNI
    );
    if (fieldTypeDni) {
      const { fields } = portalSelected.value;
      const fieldIdentification = <FieldPortal>(
        fields.find((field) => field.fieldTypeId == fieldTypeDni.id)
      );
      if (fieldIdentification) {
        const dniFieldValue = connectionDetail.find(
          (f) => f.fieldId == fieldIdentification.id
        );
        if (dniFieldValue) {
          const dniValue = dniFieldValue.valueField
            .replace("-", "")
            .replace(".", "");
          connectionDetailSelected.value = connectionDetail;
          showModalUserInformation.value = true;
          getUserInformation(dniValue, Number(companyId.value));
          getTotalAndLastDateConnection(
            Number(companyId.value),
            userMacAddress
          );
        }
      }
    }
  }
};

const handleChangeCaptivePortal = () => {
  accessPointId.value = null;
  locationId.value = "";
  connections.value = [];
};

const handleChangeLocation = () => {
  accessPointId.value = null;
  if (portalId.value && locationId.value) {
    getAccessPointByLocalityAndCaptivePortal(
      Number(locationId.value),
      portalId.value
    );
  }
};

const handleChangeCompany = () => {
  portalId.value = null;
  accessPointId.value = null;
  locationId.value = "";
  connections.value = [];
  if (companyId.value) {
    getLocations(companyId.value);
  }
};

const getStatisticsByTech = (tech: number) => {
  graphOption.value = tech as
    | typeof DEVICE_TYPE
    | typeof BROWSER
    | typeof OPERATING_SYSTEM;
  showModalStatisticByTech.value = true;
};

const showConnectionDetails = (userMac: string) => {
  macClientSelected.value = userMac;
  showModalConnectionDetails.value = true;
};

const showConnectionDetailsByLocation = (clientMac: string) => {
  macClientSelected.value = clientMac;
  graphOption.value = LOCALITY;
  showModalStatisticByTech.value = true;
};

onMounted(async () => {
  if (userLogged?.role != userRoles.ADMIN_ROL) {
    await getUser(Number(userLogged?.id));
    if (user.value.company) {
      companyId.value = user.value.company?.id;
      const companyUser = await CompanyService.company(companyId.value);
      companies.value.push(companyUser.data.data);
      getLocations(companyId.value);
    }
  }
  getAll();
});
</script>
