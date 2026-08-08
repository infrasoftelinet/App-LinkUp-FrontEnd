<template>
  <TitlePage>
    Editar políticas de privacidad.
    <AppButton size="sm" class="ml-2" @click="save" :disabled="loading || loadingUser">
      <Icon name="edit" :width="15" class-icon="mr-1" />
      Guardar
    </AppButton>
  </TitlePage>
  <div class="box col-span-12 p-5 mt-1">
    <ckeditor :editor="editor" v-model="policies" :config="config" />
  </div>
</template>
<script lang="ts" setup>
// vue
import { ref, onMounted, Ref } from "vue";

// store
import useAuthStore from "../../../stores/authStore";

// services
import companyServices from "../../../services/companyServices";

// components
import TitlePage from "../../../components/TitlePage.vue";
import AppButton from "../../../components/AppButton.vue";
import Icon from "../../../components/Icon.vue";

// hooks
import useUser from "../../../hooks/useUser";

// editor
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

// types
import { Company } from "../../../types/companyTypes";

// utils
import notifications from "../../../utils/notificationsUtils";

const { userLogged } = useAuthStore();
const { user, getUser, loadingUser } = useUser();

const editor = ClassicEditor;
const policies = ref("");
const company: Ref<Company | null> = ref(null);
const loading = ref(false);
const config = {
  toolbar: [
    "heading",
    "|",
    "fontfamily",
    "fontsize",
    "|",
    "alignment",
    "|",
    "fontColor",
    "fontBackgroundColor",
    "|",
    "bold",
    "italic",
    "strikethrough",
    "underline",
    "subscript",
    "superscript",
    "|",
    "outdent",
    "indent",
    "|",
    "bulletedList",
    "numberedList",
    "todoList",
    "|",
    "blockQuote",
    "|",
    "undo",
    "redo",
  ],
};

const save = async () => {
  loading.value = true;
  if (company) {
    await companyServices.update({
      code: String(company.value?.code),
      fiscalId: String(company.value?.fiscalId),
      fiscalName: String(company.value?.fiscalName),
      isActive: company.value?.isActive ?? true,
      maxWifiHotspotQuantity: Number(company.value?.maxWifiHotspotQuantity),
      name: String(company.value?.name),
      privacyPolicy: policies.value,
      id: company.value?.id,
      useLinkPage: company.value?.useLinkPage ?? false,
      integrationBaseUrl: company.value?.integrationBaseUrl ?? "",
      integrationCustomer: company.value?.integrationCustomer ?? 0,
      integrationApiKey: company.value?.integrationApiKey ?? "",
    });
    notifications.success("Actualizado con éxito.");
  }
  loading.value = false;
};

onMounted(async () => {
  await getUser(Number(userLogged?.id));
  if (user.value.company?.id) {
    const c = user.value.company;
    company.value = { ...c };
    policies.value = c.privacyPolicy;
  }
});
</script>
