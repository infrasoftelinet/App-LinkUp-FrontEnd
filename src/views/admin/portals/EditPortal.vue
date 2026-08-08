<template>
  <TitlePage> Editar Portal Cautivo </TitlePage>
  <FormPortal v-if="!loading" :portal="portal" :has-connections="hasConections" :loading-connections="loading" />
</template>
<script lang="ts" setup>
// vue
import { ref, Ref } from "vue";

// vue-router
import { useRouter } from "vue-router";

// services
import PortalService from "../../../services/portalService";
import ConnectionService from "../../../services/portalAccessService";

// components
import TitlePage from "../../../components/TitlePage.vue";
import FormPortal from "./FormPortal.vue";

// types
import { Portal } from "../../../types/portalTypes";

// utils
import notifications from "../../../utils/notificationsUtils";

const loading = ref(true);
const { currentRoute, push } = useRouter();
const { params } = currentRoute.value;
const portal: Ref<Portal | null> = ref(null);

const hasConections = ref(false);

const showErrorAndBack = () => {
  notifications.error("El portal solicitado es inválido.");
  push({
    name: "portals.list",
  });
};

if (!params?.id) {
  showErrorAndBack();
}

PortalService.getById(Number(params.id)).then(async (response) => {
  portal.value = response.data.data;

  // validate conections
  const { id } = portal.value

  // validate if the portal has connections
  const validateConnectionsResponse = await ConnectionService.validateIfCaptivePortalHasAnyConnection(id);

  hasConections.value = validateConnectionsResponse.data

  loading.value = false;
});
</script>
