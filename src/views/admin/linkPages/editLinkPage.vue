<template>
  <TitlePage> Editar Link Page </TitlePage>
  <FormLinkPage v-if="!loading" :link-page="linkPage" :captive-portals-prop="captivePortals" />
</template>
<script lang="ts" setup>
// vue
import { ref, Ref, onMounted } from "vue";
import { useRoute } from "vue-router";

// components
import TitlePage from "../../../components/TitlePage.vue";
import FormLinkPage from "./formLinkPage.vue";

// types
import { LinkPage } from "../../../types/linkPage";

// services
import LinkPageService from "../../../services/linkPageService";

// helpers
import { parseApiData } from "../../../helpers/linkPage";

const { params } = useRoute();
const linkPage: Ref<LinkPage | null> = ref(null);
const loading: Ref<boolean> = ref(true);
const captivePortals: Ref<number[]> = ref([])

onMounted(async () => {
  if (params?.id) {
    const linkPageId = Number(params.id);
    const linkPageApi = await LinkPageService.getById(linkPageId);
    linkPage.value = parseApiData(linkPageApi.data.data.linkPage);
    captivePortals.value = linkPageApi.data.data.captivePortals.map((captivePortal: any) => captivePortal.id);
  }
  loading.value = false;
});
</script>
