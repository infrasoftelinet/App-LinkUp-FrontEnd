<template>
  <TitlePage>
    Listado de Portales Cautivos
    <router-link :to="{ name: 'portals.create' }">
      <AppButton size="sm">
        <Icon name="plus" :width="15" class-icon="mr-1" />
        Crear Portal
      </AppButton>
    </router-link>
  </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <div
      class="sm:col-span-12 col-span-12 md:col-span-12 lg:col-span-12 xl:col-span-12 p-2"
    >
      <div class="grid grid-cols-12">
        <div class="col-span-12 md:col-span-12 lg:col-span-6 px-1">
          <FormGroup label="Cliente">
            <AppSelect
              :options="[
                { text: 'Todos', value: '', selected: true },
                ...companies.map((c) => ({ text: c.name, value: c.id })),
              ]"
              v-model="companyId"
              :disabled="loadingCompanies"
              :show-empty-text="false"
            ></AppSelect>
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
      :items="portals"
      :loading="loadingPortals"
      :total="totalPortals"
      @change-pagination="getPortals"
      :page="pagePortals"
      :per-page="perPagePortals"
    >
      <template #item-user.firstName="{ user }">
        {{ user ? user.firstName : "---" }}
      </template>
      <template #item-actions="item">
        <div class="table-actions">
          <router-link
            :to="{ name: 'portals.edit', params: { id: item.id } }"
            class="text-warning table-action-item"
            ><Icon name="edit" class-icon="inline-block" :width="18" />
            Editar
          </router-link>
          <a
            href="javascript:void(0)"
            class="text-danger table-action-item"
            @click="deletePortal(item)"
          >
            <Icon name="trash" class-icon="inline-block" :width="18" /> Eliminar
          </a>
        </div>
      </template>
    </DataTable>
  </div>
</template>
<script lang="ts" setup>
// vue
import { ComputedRef, computed, ref, Ref, onMounted } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// services
import portalService from "../../../services/portalService";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import DataTable from "../../../components/DataTable.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppSelect from "../../../components/AppSelect.vue";

// types
import type { Header } from "vue3-easy-data-table";

// hooks
import usePortals from "../../../hooks/usePortals";
import useCompanies from "../../../hooks/useCompanies";

// constants
import rolesUser from "../../../constants/rolesUser";
import { Portal } from "../../../types/portalTypes";

// utils
import notifications from "../../../utils/notificationsUtils";

const { userLogged } = useAuthStore();
const commonHeaders: Header[] = [
  {
    text: "Nombre Portal",
    value: "name",
    sortable: false,
  },
  {
    text: "Creado Por",
    value: "user.firstName",
    sortable: false,
  },
  {
    text: "Fecha",
    value: "date",
    sortable: false,
  },
  {
    text: "Acciones",
    value: "actions",
    width: 180,
  },
];
const headers: ComputedRef<Header[]> = computed(() => {
  const headers: Header[] = [];
  if (userLogged && userLogged.role == rolesUser.ADMIN_ROL) {
    headers.push({
      text: "Cliente",
      value: "company.name",
      sortable: false,
    });
  }
  headers.push(...commonHeaders);
  return headers;
});

const {
  portals,
  loadingPortals,
  getPortals,
  totalPortals,
  pagePortals,
  perPagePortals,
} = usePortals();

const { companies, getCompanies, loadingCompanies } = useCompanies();
const companyId: Ref<number | null> = ref(null);

const deletePortal = async (portal: Portal) => {
  const result = await notifications.confirm(
    `¿Seguro que desea eliminar el cliente: ${portal.name}?`
  );
  if (result) {
    portalService
      .delete(portal.id)
      .then(() => {
        notifications.success();
        getPortals(pagePortals.value, perPagePortals.value);
      })
      .catch(() => {
        notifications.error("Error intentando eliminar cliente.");
      });
  }
};

const handleSearch = () => {
  getPortals(pagePortals.value, perPagePortals.value, companyId.value);
};

onMounted(async () => {
  if (userLogged?.role?.id == rolesUser.ADMIN_ROL.id) {
    await getCompanies();
  } else {
    if (userLogged?.company?.id) {
      companyId.value = userLogged?.company?.id;
    }
  }

  handleSearch();
});
</script>
