<template>
  <div v-if="linkPage" class="col-span-12">
    <LinkPageView
      :bg-color="linkPage.backgroundColor"
      :bg-image="linkPage.backgroundImage"
      :logo="linkPage.logo"
      :title="linkPage.title"
      :description="linkPage.description"
      :text-color="linkPage.textColor"
      :logo-size="linkPage.logoSize"
      :links="linkPage.linkPageDetail"
      :banner="linkPage.banner"
      :loading="loading"
      @click-link="clickLink"
    />
  </div>
  <div class="col-span-12 align-middle powered-footer">
    <div class="text-center">
      <label class="font-semibold"
        >© 2023 Powered by
        <a href="https://linkup-ca.com" target="_blank">
          <img
            src="/images/ico-linkup.png"
          />
          LinkUp-ca
        </a></label
      >
    </div>
  </div>
</template>
<script setup lang="ts">
// vue
import { ref, Ref } from "vue";
import { useRoute, useRouter } from "vue-router";

// services
import linkPageService from "../../services/linkPageService";
import LinkPageAccessService from "../../services/linkPageAccessService";

// helpers
import { parseApiData } from "../../helpers/linkPage";
import { createUrlImage } from "../../helpers/image";

// components
import LinkPageView from "./LinkPage.vue";

// types
import { LinkPage, LinkPageDetailApi } from "../../types/linkPage";

const { params } = useRoute();
const router = useRouter();
const { id, clientMac, fullname, dni } = params;
const loading = ref(false);

const linkPage: Ref<LinkPage | null> = ref(null);

linkPageService
  .getById(Number(id))
  .then((response) => {
    const linkPageApi = response.data.data.linkPage;
    linkPage.value = parseApiData({
      ...linkPageApi,
      backgroundImage: createUrlImage(linkPageApi.backgroundImage ?? ""),
      logo: createUrlImage(linkPageApi.logo),
      banner: createUrlImage(linkPageApi.banner ?? ""),
    });
  })
  .catch(() => {
    router.push({
      name: "notFound",
    });
  });

const clickLink = async (link: LinkPageDetailApi) => {
  loading.value = true;
  await LinkPageAccessService.clickLink({
    clientMac: String(clientMac),
    linkPageDetailId: link.id,
    linkPageId: Number(linkPage.value?.id),
    dni: String(dni).trim(),
    fullname: String(fullname).trim(),
  });
  // open in new tab link.url
  // window.open(link.url, "_blank");
  // open in new window the link.url
  // window.open(link.url, "_blank", "width=1000,height=1000");
  // redirect to link.url
  location.href = `${link.url}`;

  loading.value = false;
};
</script>
