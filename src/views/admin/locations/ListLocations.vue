<template>
  <TitlePage>
    Listado de Localidades
    <AppButton
      size="sm"
      @click="addLocation"
      v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
    >
      <Icon name="user-plus" :width="15" class-icon="mr-1" />
      Crear Localidad
    </AppButton>
  </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <div
      class="sm:col-span-12 col-span-12 md:col-span-12 lg:col-span-4 xl:col-span-4 p-2"
      v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
    >
      <div class="grid grid-cols-12">
        <div class="col-span-12 md:col-span-10 px-1">
          <FormGroup label="Cliente">
            <AppSelect
              :options="[
                { text: 'Todos', value: 0, selected: true },
                ...companies.map((c) => ({ text: c.name, value: c.id })),
              ]"
              v-model="companyId"
              @change="getLocations(companyId, 1, pageSize)"
              :disabled="loadingCompanies"
              :show-empty-text="false"
            ></AppSelect>
          </FormGroup>
        </div>
        <div class="col-span-12 md:col-span-2 px-1">
          <AppButton class="" style="margin-top: 20px" @click="handleSearchAll">
            <Icon
              name="file-text"
              :width="15"
              :height="15"
              class-icon="mr-1"
            />Ver todo
          </AppButton>
        </div>
      </div>
    </div>
    <DataTable
      :headers="headers"
      :items="locations"
      :loading="loadingLocations"
      :total="totalLocations"
      :page="pageNumber"
      :perPage="pageSize"
      @change-pagination="handleChangePagination"
    >
      <template #item-client="{ location }">
        <label v-if="!location"> --- </label>
        <template v-else>
          {{ location.name }}
        </template>
      </template>
      <template #item-status="item">
        <div
          class="s form-check form-switch form-switch-sm form-check-custom form-check-solid"
        >
          <AppCheckbox
            class="form-check-input"
            type="checkbox"
            :disabled="userLogged?.role?.id != userRoles.ADMIN_ROL.id"
            v-model="item.isActive"
            @click="changeStatus(item)"
          />
        </div>
      </template>
      <template #item-actions="item">
        <div class="table-actions">
          <a
            href="javascript:void(0)"
            class="text-warning table-action-item"
            @click="editLocation(item)"
            ><Icon name="edit" class-icon="inline-block" :width="18" />
            Editar
          </a>
          <a
            href="javascript:void(0)"
            class="text-danger table-action-item"
            v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
            @click="deleteLocation(item)"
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
    @ok="formLocation.submit()"
    @hide="hideModal"
    :loading="saving"
  >
    <FormLocation
      v-if="showModal"
      :action-form="actionForm"
      :location="locationEdit"
      ref="formLocation"
      @saving="(v: boolean) => saving = v"
      @save-success="saveSucess"
    />
  </Modal>
</template>
<script lang="ts" setup>
// vue
import { nextTick, Ref, ref, onMounted } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import DataTable from "../../../components/DataTable.vue";
import Modal from "../../../components/Modal.vue";
import FormLocation from "./FormLocation.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppSelect from "../../../components/AppSelect.vue";
import AppCheckbox from "../../../components/AppCheckbox.vue";

// services
import locationServices from "../../../services/locationServices";

// types
import type { Header } from "vue3-easy-data-table";
import { Location } from "../../../types/locationTypes";

// hooks
import useLocations from "../../../hooks/useLocation";
import useCompanies from "../../../hooks/useCompanies";

// utils
import notifications from "../../../utils/notificationsUtils";

// constants
import userRoles from "../../../constants/rolesUser";

const headers: Header[] = [
  { text: "Nombre", value: "name", sortable: false },
  { text: "Descripción", value: "description", sortable: false },
  { text: "Cliente", value: "companyName" },
  { text: "Estatus", value: "status" },
  { text: "Acciones", value: "actions", width: 180 },
];
const showModal = ref(false);
const titleModal = ref("Crear Localidad");
const saving = ref(false);
const actionForm: Ref<"create" | "edit"> = ref("create");
const companyId: Ref<number> = ref(0);

const { userLogged } = useAuthStore();

const { companies, getCompanies, loadingCompanies } = useCompanies();

const {
  locations,
  getLocations,
  loadingLocations,
  totalLocations,
  pageNumber,
  pageSize,
} = useLocations();

const addLocation = () => {
  showModal.value = true;
  titleModal.value = "Crear Localidad";
  actionForm.value = "create";
};

const formLocation: Ref<any | null> = ref(null);

const locationEdit: Ref<Location | null> = ref(null);
const editLocation = (location: Location) => {
  locationEdit.value = location;
  titleModal.value = "Editar Localidad";
  actionForm.value = "edit";
  showModal.value = true;
};

const hideModal = () => {
  locationEdit.value = null;
};

const saveSucess = () => {
  showModal.value = false;
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    companyId.value = 0;
  }
  getLocations(companyId.value, pageNumber.value, pageSize.value);
};

const changeStatus = async (location: Location) => {
  const result = await notifications.confirm(
    `¿Seguro que desea cambiar el estatus de la localización: ${location.name} del cliente ${location.companyName}?`
  );
  if (result) {
    if (!location.isActive) {
      locationServices
        .deactivate(location.id)
        .then(() => {
          notifications.success();
          if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
            getLocations(undefined, 1, pageSize.value);
          } else {
            getLocations(companyId.value, 1, pageSize.value);
          }
        })
        .catch(() => {
          notifications.error(
            "Error intentando cambiar el estatus localización."
          );
        });
    } else {
      locationServices
        .activate(location.id)
        .then(() => {
          notifications.success();
          if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
            getLocations(undefined, 1, pageSize.value);
          } else {
            getLocations(companyId.value, 1, pageSize.value);
          }
        })
        .catch(() => {
          notifications.error(
            "Error intentando cambiar el estatus localización."
          );
        });
    }
  } else {
    const locationsAux = locations.value;
    locations.value = [];
    nextTick(() => {
      locations.value = [...locationsAux];
    });
  }
};

const deleteLocation = async (location: Location) => {
  const result = await notifications.confirm(
    `¿Seguro que desea eliminar la localización: ${location.name} del cliente ${location.companyName}?`
  );
  if (result) {
    locationServices
      .delete(location.id)
      .then(() => {
        notifications.success();
        if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
          getLocations(undefined, 1, pageSize.value);
        } else {
          getLocations(companyId.value, 1, pageSize.value);
        }
      })
      .catch(() => {
        notifications.error("Error intentando eliminar localización.");
      });
  }
};

const handleChangePagination = (page: number, perPage: number) => {
  getLocations(companyId.value, page, perPage);
};

const handleSearchAll = () => {
  companyId.value = 0;
  if (pageNumber.value != 1) {
    pageNumber.value = 1;
  } else {
    getLocations(companyId.value, 1, pageSize.value);
  }
};

onMounted(() => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    getCompanies();
    getLocations(undefined, pageNumber.value, pageSize.value);
  } else {
    if (userLogged?.company?.id) {
      getLocations(undefined, pageNumber.value, pageSize.value);
    }
  }
});
</script>
