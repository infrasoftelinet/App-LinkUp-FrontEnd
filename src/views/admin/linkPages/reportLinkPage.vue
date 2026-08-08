<template>
  <TitlePage> Link page </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <div class="grid grid-cols-12">
      <div
        class="sm:col-span-12 col-span-12 p-2"
        v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
      >
        <FormGroup label="Cliente">
          <AppSelect
            :options="companiesOptions"
            v-model="companyId"
            :disabled="loadingCompanies || loadingUser"
            @change="handleChangeCompany"
          ></AppSelect>
        </FormGroup>
      </div>
      <div class="sm:col-span-12 col-span-12 p-2" v-if="companyId">
        <FormGroup label="Link page">
          <AppSelect
            :options="
              linkPages.map((linkPageApi) => {
                return {
                  value: linkPageApi.id,
                  text: linkPageApi.name,
                };
              })
            "
            v-model="linkPageId"
            :disabled="loadingCompanies || loadingUser || loadingLinkPages"
            @change="handleChangeLinkPage"
          ></AppSelect>
        </FormGroup>
        <div class="col-span-12" v-if="showErrorNotFoundLinkPageForCompany">
          <div
            class="alert alert-secondary show flex items-center"
            role="alert"
          >
            <Icon name="alert-circle" class-icon="mr-2" /> No se han link page
            asociados
          </div>
        </div>
      </div>
      <template v-if="linkPage">
        <div class="sm:col-span-12 col-span-12 p-2">
          <label class="font-semibold text-base">Título:</label>
          {{ linkPage.title }}
          <RouterLink
            :to="{
              name: 'linkPages.edit',
              params: { id: linkPage.id },
            }"
          >
            <AppButton size="sm" class="float-right">
              <Icon
                name="edit"
                :width="15"
                :height="15"
                class-icon="mr-1"
              />Editar
            </AppButton>
          </RouterLink>
        </div>
        <div class="sm:col-span-12 col-span-12 p-2">
          <label class="font-semibold text-base">Descripción:</label>
          {{ linkPage.description }}
        </div>
        <div class="sm:col-span-12 col-span-12 p-2">
          <label class="font-semibold text-base">Cantidad de links:</label>
          {{ linkPage.linkPageDetail.length }}
        </div>
      </template>
    </div>
  </div>
  <template v-if="linkPage">
    <TitlePage> Reporte </TitlePage>
    <div class="box col-span-12 p-5 mt-1">
      <div class="grid grid-cols-12">
        <div
          class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 col-span-12"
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
          class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 col-span-12"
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
          class="p-2 sm:col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4 col-span-12"
        >
          <AppButton
            size="md"
            class="mb-1 mt-4"
            @click="searchLinkPageDetailCounter"
            :disabled="
              !companyId ||
              !linkPage ||
              loadingLinkPageDetailCounter ||
              !initialDate ||
              !finalDate ||
              loadingLinkPageDetailClicks
            "
          >
            <Loader
              color="black"
              type="bars"
              :size="20"
              classIcon="ml-2"
              v-if="loadingLinkPageDetailCounter || loadingLinkPageDetailClicks"
            />
            <template v-else>
              <Icon name="search" classIcon="mr-1" :width="20" :height="20" />
              Buscar
            </template>
          </AppButton>
        </div>
      </div>
      <div class="grid grid-cols-12">
        <div
          class="col-span-3 p-2"
          v-for="detail in linkPageDetailCounters?.details.filter(
            (detail) => detail.linkPageDetail
          )"
        >
          <ReportBox @click="handleClickBoxDetail(detail.linkPageDetailId)">
            <div class="text-3xl font-medium leading-8 mt-6">
              {{ detail.count }} <small class="text-xl">clicks</small>
            </div>
            <div class="text-base text-slate-500 mt-1">
              {{ detail.linkPageDetail.text }}<br />
              <label class="text-xs text-info" v-if="!companyUseFortinet"
                >Click para ver mas detalle</label
              >
            </div>
          </ReportBox>
        </div>
        <div
          class="col-span-12 mt-5"
          v-if="linkPageDetailIdSelected > 0 && !companyUseFortinet"
        >
          <h3 class="my-3 px-2">
            <label class="font-semibold text-base">Link: </label>
            {{
              linkPageDetailCounters?.details.find(
                (detail) => detail.linkPageDetailId == linkPageDetailIdSelected
              )?.linkPageDetail.text
            }}
          </h3>
          <DataTable
            :headers="headers"
            :items="linkPageDetailClicks"
            :loading="loadingLinkPageDetailClicks"
            :total="linkPageDetailClicksPagination.total"
            @change-pagination="handleChangePaginationLinkPageDetail"
          >
            <template #item-date="{ date }">
              {{ formatDate(date) }}
            </template>
            <template #item-fullName="{ fullName }">
              {{ decodeString(fullName) }}
            </template>
            <template #item-dni="{ dni }">
              {{ parseDniString(dni) }}
            </template>
          </DataTable>
        </div>
        <div class="col-span-12 mt-5" v-if="showReportDetailVoidMessage">
          <div
            class="alert alert-secondary show flex items-center"
            role="alert"
          >
            <Icon name="alert-circle" class-icon="mr-2" /> No se encontraron
            resultados para el periodo seleccionado
          </div>
        </div>
      </div>
    </div>
  </template>
</template>
<script setup lang="ts">
// vue
import { computed, Ref, ref, onMounted, ComputedRef } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppSelect from "../../../components/AppSelect.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";
import AppInput from "../../../components/AppInput.vue";
import Loader from "../../../components/loader/Loader.vue";
import ReportBox from "../../../components/Boxes/ReportBox.vue";
import DataTable from "../../../components/DataTable.vue";

// hooks
import useCompanies from "../../../hooks/useCompanies";
import useUser from "../../../hooks/useUser";
import useLinkPages from "../../../hooks/useLinkPage";
import useLinkPageDeatilCounters from "../../../hooks/usePageLinkDetailCounters";
import useLinkPageDetailClicks from "../../../hooks/useLinkPageDetailClick";

// types
import { LinkPage } from "../../../types/linkPage";
import type { Header } from "vue3-easy-data-table";
import { SelectOptionsProp } from "../../../types/propsInputTypes";

// constants
import userRoles from "../../../constants/rolesUser";

// helpers
import { formatDate } from "../../../helpers/formatDate";
import moment from "moment";
import { parseDniString, decodeString } from "../../../helpers/functions";
import dateHelpers from "../../../helpers/dateHelpers";

// get seven days before
const sevenDaysBefore = moment().subtract(15, "days").format("YYYY-MM-DD");
// get seven days after
const currentDate = moment().format("YYYY-MM-DD");

const { userLogged } = useAuthStore();
const companyId: Ref<number | null> = ref(null);
const linkPage: Ref<LinkPage | null> = ref(null);
const linkPageId: Ref<number | null> = ref(null);
const initialDate = ref(sevenDaysBefore);
const finalDate = ref(currentDate);
const linkPageDetailIdSelected = ref(0);
const showErrorNotFoundLinkPageForCompany = ref(false);
const showReportDetailVoidMessage = ref(false);

const headers: Header[] = [
  {
    text: "Fecha",
    value: "date",
  },
  {
    text: "Cliente mac",
    value: "clientMac",
  },
  {
    text: "Cliente",
    value: "fullName",
  },
  {
    text: "Identificación",
    value: "dni",
  },
];

const { companies, getCompanies, loadingCompanies } = useCompanies();
const { user, getUser, loadingUser } = useUser();
const { getLinkPages, linkPages, companyUseFortinet, loadingLinkPages } =
  useLinkPages();
const {
  getLinkPageDetailCounters,
  linkPageDetailCounters,
  loadingLinkPageDetailCounter,
} = useLinkPageDeatilCounters();
const {
  getLinkPageDetailClicks,
  linkPageDetailClicks,
  linkPageDetailClicksPagination,
  loadingLinkPageDetailClicks,
} = useLinkPageDetailClicks();

const companiesOptions: ComputedRef<SelectOptionsProp> = computed(() => {
  return companies.value
    .filter((c) => c.useLinkPage)
    .map((c) => {
      return {
        value: c.id,
        text: c.name,
      };
    });
});

const getAll = () => {
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    getCompanies();
  }
};

const setLinkPage = (linkPageApi: LinkPage) => {
  linkPage.value = {
    ...linkPageApi,
  };
};

const _getLinkPage = async () => {
  if (companyId.value) {
    linkPages.value = [];
    await getLinkPages(1, 100000, companyId.value);
    if (linkPages.value.length == 0) {
      showErrorNotFoundLinkPageForCompany.value = true;
    } else {
      showErrorNotFoundLinkPageForCompany.value = false;
    }
  }
};

const handleChangeCompany = async () => {
  linkPage.value = null;
  linkPageDetailCounters.value = null;
  linkPageDetailIdSelected.value = 0;
  linkPageDetailClicks.value = [];
  linkPageId.value = null;
  _getLinkPage();
};

const handleChangeLinkPage = () => {
  if (linkPageId.value) {
    const linkPageApi = linkPages.value.find((lp) => lp.id == linkPageId.value);
    if (linkPageApi) {
      setLinkPage(linkPageApi);
    }
  }
};

const searchLinkPageDetailCounter = async () => {
  linkPageDetailIdSelected.value = 0;
  linkPageDetailClicks.value = [];
  showReportDetailVoidMessage.value = false;
  if (linkPage.value) {
    await getLinkPageDetailCounters(
      linkPage.value.id,
      initialDate.value,
      finalDate.value
    );
    if (linkPageDetailCounters.value?.details.length == 0) {
      showReportDetailVoidMessage.value = true;
    } else {
      showReportDetailVoidMessage.value = false;
    }
  }
};

const searchLinkPageDetails = async (linkPageDetailId: number) => {
  linkPageDetailIdSelected.value = linkPageDetailId;
  await getLinkPageDetailClicks(
    linkPageDetailId,
    initialDate.value,
    finalDate.value,
    linkPageDetailClicksPagination.value.pageNumber,
    linkPageDetailClicksPagination.value.pageSize
  );
};

const handleChangePaginationLinkPageDetail = (
  page: number,
  perPage: number
) => {
  linkPageDetailClicksPagination.value.pageNumber = page;
  linkPageDetailClicksPagination.value.pageSize = perPage;
  searchLinkPageDetails(linkPageDetailIdSelected.value);
};

const handleClickBoxDetail = (linkPageDetailId: number) => {
  if (companyUseFortinet.value) {
    return;
  }
  linkPageDetailClicksPagination.value.pageNumber = 1;
  linkPageDetailClicksPagination.value.pageSize = 10;
  searchLinkPageDetails(linkPageDetailId);
};

onMounted(async () => {
  if (userLogged?.role != userRoles.ADMIN_ROL) {
    await getUser(Number(userLogged?.id));
    if (user.value.company) {
      companyId.value = user.value.company?.id;
      // Get data of client, if user logged isn't super admin
      _getLinkPage();
    }
  }
  getAll();
});
</script>
