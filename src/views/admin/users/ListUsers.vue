<template>
  <TitlePage>
    Listado de Usuarios
    <AppButton size="sm" @click="addUser">
      <Icon name="user-plus" :width="15" class-icon="mr-1" />
      Crear Usuario
    </AppButton>
  </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <div
      class="sm:col-span-12 col-span-12 md:col-span-12 lg:col-span-12 xl:col-span-12 p-2"
    >
      <div class="grid grid-cols-12">
        <div class="col-span-12 md:col-span-12 lg:col-span-4 px-1">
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
        <div class="col-span-12 md:col-span-12 lg:col-span-4 px-1">
          <FormGroup label="Nombre o apellido">
            <AppInput type="text" name="name_last_name" v-model="nameUser" />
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
      :items="users"
      :loading="loadingUsers"
      :total="totalUsers"
      @change-pagination="handleChangePagination"
      :page="pageUsers"
      :per-page="perPageUsers"
    >
      <template #item-client="{ company }">
        <label v-if="!company"> --- </label>
        <template v-else>
          {{ company.name }}
        </template>
      </template>
      <template #item-role="{ role }">
        {{ getLabelRole(role.id) }}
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
            class="text-warning table-action-item"
            @click="editUser(item)"
            ><Icon name="edit" class-icon="inline-block" :width="18" />
            Editar
          </a>
          <a
            href="javascript:void(0)"
            class="text-danger table-action-item"
            @click="deletetUser(item)"
            v-if="item.id != userLogged?.id"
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
    @ok="formUser.submit()"
    @hide="hideModal"
    :loading="saving"
  >
    <FormUser
      ref="formUser"
      v-if="showModal"
      :user="userEdit"
      :action-form="actionForm"
      @saving="(v: boolean) => saving = v"
      @save-success="saveSuccessUser"
    />
  </Modal>
</template>
<script lang="ts" setup>
//vue
import { onMounted, nextTick, ref, Ref } from "vue";

// components
import TitlePage from "../../../components/TitlePage.vue";
import DataTable from "../../../components/DataTable.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import Modal from "../../../components/Modal.vue";
import FormUser from "./FormUser.vue";
import AppCheckbox from "../../../components/AppCheckbox.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppSelect from "../../../components/AppSelect.vue";
import AppInput from "../../../components/AppInput.vue";

// types
import type { Header } from "vue3-easy-data-table";
import { User } from "../../../types/userTypes";

// hooks
import useUsersWithPagination from "../../../hooks/usersWithPaginationHook";
import useAuthStore from "../../../stores/authStore";
import useCompanies from "../../../hooks/useCompanies";

// utils
import notifications from "../../../utils/notificationsUtils";
import userServices from "../../../services/userServices";
import { getLabelRole } from "../../../helpers/role";

const { userLogged } = useAuthStore();
const showModal = ref(false);
const titleModal = ref("Crear Usuario");
const saving = ref(false);
const headers: Header[] = [
  { text: "Nombre", value: "firstName", sortable: false },
  { text: "Apellido", value: "lastName", sortable: false },
  { text: "E-mail", value: "email", sortable: false },
  { text: "Rol", value: "role", sortable: false },
  { text: "Cliente", value: "client" },
  { text: "Estatus", value: "status" },
  { text: "Acciones", value: "actions", width: 180 },
];
const nameUser = ref("");

const {
  users,
  getUsersWithPagination,
  loadingUsers,
  totalUsers,
  pageUsers,
  perPageUsers,
} = useUsersWithPagination();

const { companies, getCompanies, loadingCompanies } = useCompanies();
const companyId: Ref<number | null> = ref(null);

const actionForm: Ref<"create" | "edit"> = ref("create");
const addUser = () => {
  showModal.value = true;
  titleModal.value = "Crear Usuario";
  actionForm.value = "create";
};

const formUser: Ref<any | null> = ref(null);
const saveSuccessUser = () => {
  showModal.value = false;
  getUsersWithPagination(
    pageUsers.value,
    perPageUsers.value,
    companyId.value,
    nameUser.value
  );
};

const userEdit: Ref<User | null> = ref(null);
const editUser = (user: User) => {
  userEdit.value = user;
  showModal.value = true;
  titleModal.value = "Editar Usuario";
  actionForm.value = "edit";
};

const changeStatus = async (user: User) => {
  const result = await notifications.confirm(
    `¿Seguro que desea cambiar el estatus del usuario: ${user.firstName} ${user.lastName}?`
  );
  if (result) {
    userServices
      .changeStatus(user.id, user.isActive)
      .then(() => {
        notifications.success();
        getUsersWithPagination(
          pageUsers.value,
          perPageUsers.value,
          companyId.value,
          nameUser.value
        );
      })
      .catch(() => {
        notifications.error("Error intentando cambiar el estatus del usuario.");
      });
  } else {
    const usersAux = users.value;
    users.value = [];
    nextTick(() => {
      users.value = usersAux;
    });
  }
};

const deletetUser = async (user: User) => {
  const result = await notifications.confirm(
    `¿Seguro que desea eliminar el usuario: ${user.firstName} ${user.lastName}?`
  );
  if (result) {
    userServices
      .delete(user.id)
      .then(() => {
        notifications.success();
        getUsersWithPagination(
          pageUsers.value,
          perPageUsers.value,
          companyId.value,
          nameUser.value
        );
      })
      .catch(() => {
        notifications.error("Error intentando eliminar cliente.");
      });
  }
};

const hideModal = () => {
  userEdit.value = null;
};

const handleSearch = () => {
  getUsersWithPagination(
    1,
    perPageUsers.value,
    companyId.value,
    nameUser.value
  );
};

const handleChangePagination = (page: number, perPage: number) => {
  getUsersWithPagination(page, perPage, companyId.value, nameUser.value);
};

onMounted(() => {
  getUsersWithPagination(
    pageUsers.value,
    perPageUsers.value,
    companyId.value,
    nameUser.value
  );
  getCompanies();
});
</script>
