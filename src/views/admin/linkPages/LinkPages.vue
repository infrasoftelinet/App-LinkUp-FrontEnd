<template>
  <TitlePage>
    Listado de link pages
    <router-link :to="{ name: 'linkPages.create' }">
      <AppButton
        size="sm"
        v-if="userLogged?.role?.id == rolesUser.ADMIN_ROL.id"
      >
        <Icon name="plus" :width="15" class-icon="mr-1" />
        Crear link page
      </AppButton>
    </router-link>
  </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <div
      class="sm:col-span-12 col-span-12 md:col-span-12 lg:col-span-12 xl:col-span-12 p-2"
    >
      <div class="grid grid-cols-12">
        <div class="col-span-12 md:col-span-12 lg:col-span-5 px-1">
          <FormGroup label="Nombre">
            <AppInput
              type="text"
              name="name_access_point"
              v-model="nameFilter"
            />
          </FormGroup>
        </div>
        <div
          class="col-span-12 md:col-span-12 lg:col-span-5 px-1"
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
      :items="linkPages"
      :loading="loadingLinkPages"
      :total="totalLinkPages"
      :page="pageLinkPages"
      :per-page="perPageLinkPages"
      @change-pagination="handleChangePagination"
    >
      <template #item-actions="item">
        <div class="table-actions">
          <router-link
            :to="{ name: 'linkPages.edit', params: { id: item.id } }"
            class="text-warning table-action-item"
            ><Icon name="edit" class-icon="inline-block" :width="18" />
            Editar
          </router-link>
          <a
            href="javascript:void(0)"
            class="text-danger table-action-item"
            v-if="userLogged?.role?.id == rolesUser.ADMIN_ROL.id"
            @click="deleteLinkPage(item)"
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
import { computed, ComputedRef, Ref, ref, onMounted, nextTick } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import DataTable from "../../../components/DataTable.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppInput from "../../../components/AppInput.vue";
import AppSelect from "../../../components/AppSelect.vue";

// service
import linkPageService from "../../../services/linkPageService";

// types
import type { Header } from "vue3-easy-data-table";
import type { LinkPage } from "../../../types/linkPage";

// hooks
import useCompanies from "../../../hooks/useCompanies";
import useLinkPages from "../../../hooks/useLinkPage";

// utils
import notifications from "../../../utils/notificationsUtils";

// constants
import userRoles from "../../../constants/rolesUser";
import rolesUser from "../../../constants/rolesUser";

const { userLogged } = useAuthStore();

const headers: Header[] = [
  { text: "Nombre", value: "name", sortable: false },
  { text: "Cliente", value: "company.name", sortable: false },
  { text: "Acciones", value: "actions", width: 180 },
];

const nameFilter = ref("");
const { companies, getCompanies, loadingCompanies } = useCompanies();
const companyId: Ref<number | null> = ref(0);
const {
  linkPages,
  getAllLinkPages,
  loadingLinkPages,
  pageLinkPages,
  perPageLinkPages,
  totalLinkPages,
} = useLinkPages();

const getLinkPagesData = () => {
  console.log("getLinkPagesData");
  const _companyId =
    companyId.value && companyId.value > 0 ? companyId.value : undefined;
  getAllLinkPages(
    pageLinkPages.value,
    perPageLinkPages.value,
    _companyId,
    nameFilter.value
  );
};

const handleSearch = () => {
  pageLinkPages.value = 1;
  getLinkPagesData();
};

const handleChangePagination = (page: number, perPage: number) => {
  pageLinkPages.value = page;
  perPageLinkPages.value = perPage;
  getLinkPagesData();
};

const deleteLinkPage = async (linkPage: LinkPage) => {
  const result = await notifications.confirm(
    `¿Seguro que desea eliminar el link page: ${linkPage.name}?`
  );
  if (result) {
    loadingLinkPages.value = true;
    linkPageService
      .delete(linkPage.id)
      .then(() => {
        notifications.success();
        pageLinkPages.value = 1;
        getLinkPagesData();
      })
      .catch(() => {
        notifications.error("Error intentando eliminar link page.");
      })
      .finally(() => {
        loadingLinkPages.value = false;
      });
  }
};

onMounted(async () => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    await getCompanies();
  } else {
    companyId.value = Number(userLogged?.company?.id) ?? null;
  }
  getLinkPagesData();
});
</script>
