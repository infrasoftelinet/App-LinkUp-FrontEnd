<template>
  <TitlePage>
    Listado de puntos de acceso
    <AppButton
      size="sm"
      @click="addAccessPoint"
      v-if="userLogged?.role?.id == rolesUser.ADMIN_ROL.id"
    >
      <Icon name="plus" :width="15" class-icon="mr-1" />
      Crear Punto de Acceso
    </AppButton>
  </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <div
      class="sm:col-span-12 col-span-12 md:col-span-12 lg:col-span-12 xl:col-span-12 p-2"
    >
      <div class="grid grid-cols-12">
        <div
          class="col-span-12 md:col-span-12 lg:col-span-3 px-1"
          v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
        >
          <FormGroup label="Cliente">
            <AppSelect
              :options="[
                { text: 'Todos', value: 0, selected: true },
                ...companies.map((c) => ({ text: c.name, value: c.id })),
              ]"
              v-model="companyId"
              :disabled="loadingCompanies"
              :show-empty-text="false"
              @change="handleChangeCompany"
            ></AppSelect>
          </FormGroup>
        </div>
        <div class="col-span-12 md:col-span-12 lg:col-span-5 px-1">
          <div class="grid grid-cols-12">
            <div class="col-span-12 md:col-span-12 lg:col-span-6 px-1">
              <FormGroup label="Localidad">
                <AppSelect
                  :options="[
                    { text: 'Todos', value: 0, selected: true },
                    ...locations.map((c) => ({ text: c.name, value: c.id })),
                  ]"
                  v-model="locationId"
                  :disabled="loadingLocations"
                  :show-empty-text="false"
                ></AppSelect>
              </FormGroup>
            </div>
            <div class="col-span-12 md:col-span-12 lg:col-span-6 px-1">
              <FormGroup label="Estatus">
                <AppSelect
                  :show-empty-text="false"
                  :options="[
                    { text: 'Todos', value: '', selected: true },
                    { text: 'Activo', value: 1 },
                    { text: 'Inactivo', value: 0 },
                  ]"
                  v-model="isStatus"
                />
              </FormGroup>
            </div>
          </div>
        </div>
        <div class="col-span-12 md:col-span-12 lg:col-span-3 px-1">
          <FormGroup label="Nombre o Mac Address">
            <AppInput
              type="text"
              name="name_access_point"
              v-model="nameOrMac"
            />
          </FormGroup>
        </div>
        <div class="col-span-12 md:col-span-12 lg:col-span-1 px-1 pt-1">
          <AppButton size="md" class="mt-4" @click="handleSearch">
            <Icon
              name="search"
              :width="15"
              :height="15"
              class-icon="mr-1"
            />Buscar
          </AppButton>
        </div>
      </div>
    </div>
    <DataTable
      :headers="headers"
      :items="accessPoints"
      :loading="loadingAccessPoints"
      :total="totalAccessPoint"
      :page="pageAccessPoints"
      :per-page="perPageAccessPoints"
      @change-pagination="(page: number, perPage:number) => getAccessPoints(page, perPage, null, nameOrMac, statusFilter, companyId, locationId)"
    >
      <template #item-captivePortal="{ captivePortal }">
        <template v-if="captivePortal">
          {{ captivePortal.name }}
        </template>
      </template>
      <template #item-status="item">
        <div
          class="s form-check form-switch form-switch-sm form-check-custom form-check-solid"
        >
          <AppCheckbox
            class="form-check-input"
            type="checkbox"
            v-model="item.isActive"
            @click="changeStatus(item)"
            :disabled="userLogged?.role?.id != userRoles.ADMIN_ROL.id"
          />
        </div>
      </template>
      <template #item-actions="item">
        <div class="table-actions">
          <a
            href="javascript:void(0)"
            class="text-warning table-action-item"
            @click="editAccessPoint(item)"
            ><Icon name="edit" class-icon="inline-block" :width="18" />
            Editar
          </a>
          <a
            href="javascript:void(0)"
            class="text-danger table-action-item"
            v-if="userLogged?.role?.id == rolesUser.ADMIN_ROL.id"
            @click="deleteCompany(item)"
          >
            <Icon name="trash" class-icon="inline-block" :width="18" /> Eliminar
          </a>
        </div>
      </template>
    </DataTable>
  </div>
  <Modal
    v-model="showModal"
    :title="titleModal"
    size="xl"
    @ok="formAccessPoint.submit()"
    @hide="hideModal"
    :loading="saving"
  >
    <FormAccessPoint
      v-if="showModal"
      :action-form="actionForm"
      :access-point="accessPointEdit"
      ref="formAccessPoint"
      @saving="(v: boolean) => saving = v"
      @save-success="saveSucess"
    />
  </Modal>
</template>
<script lang="ts" setup>
// vue
import { computed, ComputedRef, Ref, ref, onMounted, nextTick } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import DataTable from "../../../components/DataTable.vue";
import Modal from "../../../components/Modal.vue";
import FormAccessPoint from "./FormAccessPoint.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppInput from "../../../components/AppInput.vue";
import AppSelect from "../../../components/AppSelect.vue";
import AppCheckbox from "../../../components/AppCheckbox.vue";

// services
import accessPointService from "../../../services/accessPointService";

// types
import type { Header } from "vue3-easy-data-table";
import { AccessPoint } from "../../../types/accessPoint";

// hooks
import useAccessPoints from "../../../hooks/useAccessPoints";
import useCompanies from "../../../hooks/useCompanies";
import useLocation from "../../../hooks/useLocation";

// utils
import notifications from "../../../utils/notificationsUtils";

// constants
import userRoles from "../../../constants/rolesUser";
import rolesUser from "../../../constants/rolesUser";

const { userLogged } = useAuthStore();

const headers: Header[] = [
  { text: "Nombre", value: "name", sortable: false },
  { text: "Serial", value: "serial", sortable: false },
  { text: "Mac Address", value: "macAddress", sortable: false },
  { text: "Portal Cautivo", value: "captivePortal", sortable: false },
  { text: "Plataforma", value: "platform.name", sortable: false },
  { text: "Descripción", value: "description", sortable: false },
  { text: "Ubicación", value: "location", sortable: false },
  { text: "Localidad", value: "locality.name", sortable: false },
  { text: "Estatus", value: "status" },
  { text: "Acciones", value: "actions", width: 180 },
];
const showModal = ref(false);
const titleModal = ref("Crear Cliente");
const saving = ref(false);
const actionForm: Ref<"create" | "edit"> = ref("create");
const isStatus: Ref<number | ""> = ref("");
const nameOrMac = ref("");
const { companies, getCompanies, loadingCompanies } = useCompanies();
const companyId: Ref<number | null> = ref(0);
const { locations, getLocations, loadingLocations } = useLocation();
const locationId: Ref<number | null> = ref(0);

const {
  accessPoints,
  getAccessPoints,
  loadingAccessPoints,
  totalAccessPoint,
  pageAccessPoints,
  perPageAccessPoints,
} = useAccessPoints();

const addAccessPoint = () => {
  showModal.value = true;
  titleModal.value = "Crear Punto de Acceso";
  actionForm.value = "create";
};

const formAccessPoint: Ref<any | null> = ref(null);

const accessPointEdit: Ref<AccessPoint | null> = ref(null);
const editAccessPoint = (accessPoint: AccessPoint) => {
  accessPointEdit.value = accessPoint;
  titleModal.value = "Editar punto de acceso";
  actionForm.value = "edit";
  showModal.value = true;
};

const hideModal = () => {
  accessPointEdit.value = null;
};

const statusFilter: ComputedRef<boolean | null> = computed(() => {
  if (isStatus.value == "") {
    return null;
  }
  if (Number(isStatus.value) == 1) {
    return true;
  } else if (Number(isStatus.value) == 0) {
    return false;
  }

  return null;
});

const saveSucess = () => {
  showModal.value = false;
  accessPointEdit.value = null;

  getAccessPoints(
    pageAccessPoints.value,
    perPageAccessPoints.value,
    null,
    nameOrMac.value,
    statusFilter.value,
    companyId.value,
    locationId.value
  );
};

const handleSearch = () => {
  if (pageAccessPoints.value != 1) {
    pageAccessPoints.value = 1;
  } else {
    getAccessPoints(
      pageAccessPoints.value,
      perPageAccessPoints.value,
      null,
      nameOrMac.value,
      statusFilter.value,
      companyId.value,
      locationId.value
    );
  }
};

const handleChangeCompany = () => {
  locationId.value = null;
  locations.value = [];
  if (companyId.value) {
    getLocations(companyId.value);
  }
};

const changeStatus = async (accessPoint: AccessPoint) => {
  const result = await notifications.confirm(
    `¿Seguro que desea cambiar el estatus para el punto de acceso: ${accessPoint.name}?`
  );
  if (result) {
    if (!accessPoint.isActive) {
      accessPointService
        .deactivate(accessPoint.id)
        .then(() => {
          notifications.success();
          getAccessPoints(
            pageAccessPoints.value,
            perPageAccessPoints.value,
            null,
            nameOrMac.value,
            statusFilter.value,
            companyId.value,
            locationId.value
          );
        })
        .catch(() => {
          notifications.error(
            "Error intentando cambiar el estatus del punto de acceso."
          );
        });
    } else {
      accessPointService
        .activate(accessPoint.id)
        .then(() => {
          notifications.success();
          getAccessPoints(
            pageAccessPoints.value,
            perPageAccessPoints.value,
            null,
            nameOrMac.value,
            statusFilter.value,
            companyId.value,
            locationId.value
          );
        })
        .catch(() => {
          notifications.error(
            "Error intentando cambiar el estatus del punto de acceso."
          );
        });
    }
  } else {
    const accessPointsAux = accessPoints.value;
    accessPoints.value = [];
    nextTick(() => {
      accessPoints.value = [...accessPointsAux];
    });
  }
};

const deleteCompany = async (accessPoint: AccessPoint) => {
  const result = await notifications.confirm(
    `¿Seguro que desea eliminar el punto de acceso: ${accessPoint.name}?`
  );
  if (result) {
    accessPointService
      .delete(accessPoint.id)
      .then(() => {
        notifications.success();
        getAccessPoints(
          pageAccessPoints.value,
          perPageAccessPoints.value,
          null,
          nameOrMac.value,
          statusFilter.value,
          companyId.value,
          locationId.value
        );
      })
      .catch(() => {
        notifications.error("Error intentando eliminar punto de accesso.");
      });
  }
};

onMounted(async () => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    await getCompanies();
  } else {
    companyId.value = null;
    const userCompanyId = userLogged?.company?.id;
    if (userCompanyId) {
      await getLocations(userCompanyId);
    }
  }
  getAccessPoints(
    pageAccessPoints.value,
    perPageAccessPoints.value,
    null,
    nameOrMac.value,
    statusFilter.value,
    companyId.value,
    locationId.value
  );
});
</script>
