<template>
  <TitlePage>
    Listado de Clientes
    <AppButton size="sm" @click="addCompany">
      <Icon name="user-plus" :width="15" class-icon="mr-1" />
      Crear Cliente
    </AppButton>
  </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <DataTable
      :headers="headers"
      :items="companies"
      :loading="loadingCompanies"
      :total="totalCompanies"
      @change-pagination="getCompaniesWithPagination"
      :page="pageCompanies"
      :per-page="perPageCompanies"
    >
      <template #item-client="{ company }">
        <label v-if="!company"> --- </label>
        <template v-else>
          {{ company.name }}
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
          />
        </div>
      </template>
      <template #item-actions="item">
        <div class="table-actions">
          <a
            href="javascript:void(0)"
            class="text-warning mr-2 table-action-item"
            @click="editCompany(item)"
            ><Icon name="edit" :width="18" />
            Editar
          </a>
          <a
            href="javascript:void(0)"
            class="text-danger table-action-item"
            @click="deleteCompany(item)"
          >
            <Icon name="trash" :width="18" /> Eliminar
          </a>
        </div>
      </template>
    </DataTable>
  </div>
  <Modal
    v-model="showModal"
    :title="titleModal"
    size="xl"
    @ok="formCompany.submit()"
    @hide="hideModal"
    :loading="saving"
  >
    <FormCompany
      v-if="showModal"
      :action-form="actionForm"
      :company="companyEdit"
      ref="formCompany"
      @saving="(v: boolean) => saving = v"
      @save-success="saveSucess"
    />
  </Modal>
</template>
<script lang="ts" setup>
// vue
import { nextTick, Ref, ref, onMounted } from "vue";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import DataTable from "../../../components/DataTable.vue";
import Modal from "../../../components/Modal.vue";
import FormCompany from "./FormCompany.vue";
import AppCheckbox from "../../../components/AppCheckbox.vue";

// services
import companyServices from "../../../services/companyServices";

// types
import type { Header, Item } from "vue3-easy-data-table";
import { Company } from "../../../types/companyTypes";

// hooks
import useCompaniesWithPagination from "../../../hooks/useCompaniesWithPagination";

// utils
import notifications from "../../../utils/notificationsUtils";

const headers: Header[] = [
  { text: "Nombre", value: "name", sortable: false },
  { text: "Rif", value: "fiscalId", sortable: false },
  { text: "Razón Social", value: "fiscalName", sortable: false },
  { text: "Código", value: "code" },
  { text: "Estatus", value: "status" },
  { text: "Acciones", value: "actions", width: 180 },
];
const showModal = ref(false);
const titleModal = ref("Crear Cliente");
const saving = ref(false);
const actionForm: Ref<"create" | "edit"> = ref("create");

const {
  companies,
  getCompaniesWithPagination,
  loadingCompanies,
  totalCompanies,
  pageCompanies,
  perPageCompanies,
} = useCompaniesWithPagination();

const addCompany = () => {
  showModal.value = true;
  titleModal.value = "Crear Cliente";
  actionForm.value = "create";
};

const formCompany: Ref<any | null> = ref(null);

const companyEdit: Ref<Company | null> = ref(null);
const editCompany = (company: Company) => {
  companyEdit.value = company;
  titleModal.value = "Editar Cliente";
  actionForm.value = "edit";
  showModal.value = true;
};

const hideModal = () => {
  companyEdit.value = null;
};

const saveSucess = () => {
  showModal.value = false;
  getCompaniesWithPagination(pageCompanies.value, perPageCompanies.value);
};

const changeStatus = async (company: Company) => {
  const result = await notifications.confirm(
    `¿Seguro que desea cambiar el estatus del cliente: ${company.name}?`
  );
  if (result) {
    if (!company.isActive) {
      companyServices
        .deactivate(company.id)
        .then(() => {
          notifications.success();
          getCompaniesWithPagination(
            pageCompanies.value,
            perPageCompanies.value
          );
        })
        .catch(() => {
          notifications.error(
            "Error intentando cambiar el estatus del cliente."
          );
        });
    } else {
      companyServices
        .activate(company.id)
        .then(() => {
          notifications.success();
          getCompaniesWithPagination(
            pageCompanies.value,
            perPageCompanies.value
          );
        })
        .catch(() => {
          notifications.error(
            "Error intentando cambiar el estatus del cliente."
          );
        });
    }
  } else {
    const companiesAux = companies.value;
    companies.value = [];
    nextTick(() => {
      companies.value = [...companiesAux];
    });
  }
};

const deleteCompany = async (company: Company) => {
  const result = await notifications.confirm(
    `¿Seguro que desea eliminar el cliente: ${company.name}?`
  );
  if (result) {
    companyServices
      .delete(company.id)
      .then(() => {
        notifications.success();
        getCompaniesWithPagination(pageCompanies.value, perPageCompanies.value);
      })
      .catch(() => {
        notifications.error("Error intentando eliminar cliente.");
      });
  }
};

onMounted(() => {
  getCompaniesWithPagination(pageCompanies.value, perPageCompanies.value);
});
</script>
