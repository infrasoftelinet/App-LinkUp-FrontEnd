<template>
  <div class="col-span-12 mt-5" v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id">
    <AdminGeneralCounter />
  </div>
  <div class="col-span-12 mt-5" v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id">
    <div class="flex items-center h-10">
      <h2 class="text-lg font-medium truncate mr-5">Reporte por cliente</h2>
    </div>
    <div class="grid grid-cols-12">
      <div class="col-span-6 m-2">
        <FormGroup label="Cliente: ">
          <AppSelect
            :options="companies.map((c) => ({ text: c.name, value: c.id }))"
            v-model="company"
            :disabled="loadingCompanies"
            @change="
              portal = 0;
              getPortals(1, 100000);
            "
          />
        </FormGroup>
      </div>
      <div class="col-span-6 m-2">
        <FormGroup label="Portal cautivo: ">
          <AppSelect
            :options="
              portals
                .filter((p) => p.company.id == company)
                .map((p) => ({ text: p.name, value: p.id }))
            "
            v-model.number="portal"
            :disabled="loadingPortals || loadingCompanies"
          />
        </FormGroup>
      </div>
    </div>
  </div>
  <div class="col-span-12 mt-5" v-else>
    <FormGroup label="Portal cautivo: ">
      <AppSelect
        :options="
          portals
            .filter((p) => p.company.id == company)
            .map((p) => ({ text: p.name, value: p.id }))
        "
        v-model.number="portal"
        :disabled="loadingPortals || loadingCompanies"
      />
    </FormGroup>
  </div>
  <div class="col-span-12">
    <CompanyCounters
      :is-super-admin="userLogged?.role == userRoles.ADMIN_ROL"
      :portal-id="portal"
      ref="companyCounters"
    />
  </div>
  <div class="col-span-12">
    <GraphConnectionsByDate :portal-id="portal" :company-id="company" ref="graphConnectionByDate" />
  </div>
  <div class="col-span-12">
    <GraphTechnologies :portal-id="portal" />
  </div>
  <div class="col-span-12">
    <GraphByHours :portal-id="portal" />
  </div>
</template>
<script lang="ts" setup>
// vue
import { ref, Ref } from "vue";

// store
import useAuthStore from "../../stores/authStore";

// components
import AppSelect from "../../components/AppSelect.vue";
import AdminGeneralCounter from "./dashboard/AdminGeneralCounter.vue";
import CompanyCounters from "./dashboard/ClientCounters.vue";
import FormGroup from "../../components/form/FormGroup.vue";
import GraphConnectionsByDate from "./dashboard/GraphConnectionsByDate.vue";
import GraphTechnologies from "./dashboard/GraphTechnologies.vue";
import GraphByHours from "./dashboard/GraphByHours.vue";

// hooks
import useCompanies from "../../hooks/useCompanies";
import usePortals from "../../hooks/usePortals";
import useUser from "../../hooks/useUser";

// constants
import userRoles from "../../constants/rolesUser";

const { userLogged } = useAuthStore();
const company = ref(0);
const portal = ref(0);
const companyCounters = ref();
const graphConnectionByDate = ref();
const { companies, getCompanies, loadingCompanies } = useCompanies();
const { portals, getPortals, loadingPortals } = usePortals();
const { user, getUser } = useUser();

const setCompany = async () => {
  await getUser(Number(userLogged?.id));
  if (user.value.company) {
    company.value = user.value.company.id;
    await getPortals(1, 1000);
    if (portals.value.length > 0) {
      portal.value = portals.value[0].id;
    } else {
      portal.value = 0;
    }
  }
};

if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
  getCompanies();
} else {
  setCompany();
}
</script>
