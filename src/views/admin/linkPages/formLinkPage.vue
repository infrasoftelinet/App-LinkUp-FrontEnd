<template>
  <div class="box col-span-5 p-5 mt-1">
    <AppForm
      :on-submit="save"
      text-button-submit="Guardar"
      :loading="saving"
      hideButtonSubmit
    >
      <form-wizard
        step-size="xs"
        color="#3e3f3d"
        next-button-text="Siguiente"
        back-button-text="Regresar"
        finish-button-text="Guardar"
      >
        <!-- tab captive portal -->
        <tab-content
          title="Link page"
          icon="fa fa-desktop"
          :before-change="handleValidateTabLinkPageSection"
        >
          <FormGroup
            label="Cliente"
            required
            :error="
              $v.companyId.$error
                ? String($v.companyId.$errors[0].$message)
                : ''
            "
            v-if="userLogged?.role?.id == userRoles.ADMIN_ROL.id"
          >
            <AppSelect
              :options="companiesOptions"
              v-model="$v.companyId.$model"
              :error="$v.companyId.$error"
              required
              :disabled="loadingLinkPages"
              @change="handleChangeCompany"
            />
          </FormGroup>
          <FormGroup
            label="Nombre"
            required
            :error="$v.name.$error ? String($v.name.$errors[0].$message) : ''"
          >
            <AppInput
              v-model="$v.name.$model"
              :error="$v.name.$error"
              required
              name="name"
            />
          </FormGroup>
          <FormGroup label="Tipo de Fondo" required>
            <div>
              <AppInput
                v-model="linkPageFormState.backrgoundType"
                required
                type="radio"
                name="backrgoundType"
                :value="BACKGROUND_TYPES.COLOR"
                @click="$v.backgroundImage.$model = null"
              />
              Color
              <AppInput
                v-model="linkPageFormState.backrgoundType"
                required
                type="radio"
                name="backrgoundType"
                class="ml-5"
                :value="BACKGROUND_TYPES.IMAGE"
              />
              Imagen
            </div>
          </FormGroup>
          <FormGroup
            label="Imagen de Fondo"
            required
            :error="
              $v.backgroundImage.$error
                ? String($v.backgroundImage.$errors[0].$message)
                : ''
            "
            v-if="linkPageFormState.backrgoundType == BACKGROUND_TYPES.IMAGE"
          >
            <AppInputFile
              accept=".png, .jpg, .jpeg, .webp"
              v-model="$v.backgroundImage.$model"
              :error="$v.backgroundImage.$error"
              base64
              @change="$v.backgroundColor.$model = '#ffffff'"
            />
          </FormGroup>
          <FormGroup
            label="Color de Fondo"
            required
            :error="
              $v.backgroundColor.$error
                ? String($v.backgroundColor.$errors[0].$message)
                : ''
            "
            v-if="linkPageFormState.backrgoundType == BACKGROUND_TYPES.COLOR"
          >
            <AppInput
              v-model="$v.backgroundColor.$model"
              :error="$v.backgroundColor.$error"
              required
              type="color"
              @change="$v.backgroundImage.$model = null"
            />
          </FormGroup>
          <FormGroup
            label="Color del Texto"
            required
            :error="
              $v.textColor.$error
                ? String($v.textColor.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              type="color"
              v-model="$v.textColor.$model"
              :error="$v.textColor.$error"
            />
          </FormGroup>
          <FormGroup
            label="Logo"
            required
            :error="$v.logo.$error ? String($v.logo.$errors[0].$message) : ''"
          >
            <AppInputFile
              accept=".png, .jpg, .jpeg, .webp"
              v-model="$v.logo.$model"
              :error="$v.logo.$error"
              base64
            />
          </FormGroup>
          <FormGroup
            label="Tamaño del logo"
            required
            :error="
              $v.logoSize.$error ? String($v.logoSize.$errors[0].$message) : ''
            "
          >
            <AppInput
              type="range"
              v-model="$v.logoSize.$model"
              :error="$v.logoSize.$error"
            />
          </FormGroup>
          <FormGroup
            label="Fuente"
            required
            :error="
              $v.fontType.$error ? String($v.fontType.$errors[0].$message) : ''
            "
          >
            <AppSelect
              :options="FONT_TYPE_OPTIONS"
              v-model="$v.fontType.$model"
              :error="$v.fontType.$error"
              required
            />
          </FormGroup>
          <FormGroup
            label="Título"
            required
            :error="$v.title.$error ? String($v.title.$errors[0].$message) : ''"
          >
            <AppInput
              v-model="$v.title.$model"
              :error="$v.title.$error"
              required
              name="title"
            />
          </FormGroup>
          <FormGroup
            label="Descripción"
            required
            :error="
              $v.description.$error
                ? String($v.description.$errors[0].$message)
                : ''
            "
          >
            <AppInput
              v-model="$v.description.$model"
              :error="$v.description.$error"
              required
              name="description"
            />
          </FormGroup>
          <FormGroup label="Banner de footer">
            <template #append-label v-if="linkPageFormState.banner">
              <AppButton
                color="danger"
                outline
                class="text-xs h-6 ml-1"
                @click="linkPageFormState.banner = null"
              >
                <Icon name="trash" :width="15" :height="15" /> Eliminar
              </AppButton>
            </template>
            <AppInputFile
              accept=".png, .jpg, .jpeg, .webp"
              v-model="linkPageFormState.banner"
              base64
              title="Se recomienda una imagen rectangular, medidas recomendadas: 1200px * 350px"
            />
            <small class="text-primary"
              >Se recomienda una imagen rectangular, medidas recomendadas:
              1200px * 350px</small
            >
          </FormGroup>
        </tab-content>
        <!-- End tab captive portal -->

        <!-- Tab links -->
        <tab-content
          title="Enlaces"
          icon="fa fa-link"
          :before-change="handleValidateTabLinksSection"
        >
          <div class="col-span-12 mt-5">
            <h2 class="text-base font-bold mb-2">
              Lista de enlaces
              <AppButton
                color="primary"
                outline
                class="text-xs h-6 float-right"
                @click="addLink"
              >
                <Icon name="plus" :width="15" :height="15" /> Agregar (F2)
              </AppButton>
            </h2>
            <hr />
          </div>
          <div class="col-span-12">
            <TableListLinks
              :links="linkPageFormState.links"
              @delete-link="(index) => linkPageFormState.links.splice(index, 1)"
              @duplicate-link="copyLink"
            />
          </div>
        </tab-content>
        <!-- End tab links -->

        <!-- Tab captive portals -->
        <tab-content
          title="Portal cautivo"
          icon="fa fa-mobile-alt"
          :before-change="handleValidateTabCaptivePortalSection"
        >
          <div class="col-span-12" v-if="$v.companyId.$model">
            <h2 class="text-base font-bold mb-2">Portales cautivos</h2>
            <div class="table-responsive" v-if="portals.length > 0">
              <table class="table table-accesspoints">
                <tbody>
                  <tr v-for="portal in portals">
                    <td>
                      <AppCheckbox
                        :id="`captive-portal-checkbox-${portal.id}`"
                        :name="`captive-portal-checkbox-${portal.id}`"
                        :disabled="loadingPortals"
                        :checked="captivePortals.includes(portal.id)"
                        @change="() => handleClickPortal(portal.id)"
                      />
                    </td>
                    <td>
                      <a
                        class="tooltip text-warning mr-2 inline-block"
                        href="javascript:void(0)"
                        v-tippy="
                          `Portal cautivo ya está asignado al link page: ${portal.linkPage?.name}`
                        "
                        v-if="
                          portal.linkPageId && portal.linkPageId != linkPageId
                        "
                      >
                        <Icon name="alert-triangle" />
                      </a>
                      {{ portal.name }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div
              class="alert alert-secondary show flex items-center"
              role="alert"
              v-else
            >
              <Icon name="alert-circle" class-icon="mr-2" /> No se han
              encontrado portales cautivos registrados.
            </div>
          </div>
        </tab-content>
        <!-- End tab captive portals -->

        <template #finish>
          <AppButton
            color="primary"
            size="md"
            type="submit"
            class="w-32"
            :disabled="saving"
          >
            <Loader
              color="white"
              type="bars"
              :size="20"
              classIcon="mr-2"
              v-if="saving"
            />
            <template v-if="!saving">Guardar</template>
          </AppButton>
        </template>
      </form-wizard>
    </AppForm>
  </div>
  <div class="col-span-7">
    <PhonePreview>
      <LinkPageView
        :bg-color="linkPageFormState.backgroundColor"
        :bg-image="linkPageFormState.backgroundImage"
        :title="linkPageFormState.title"
        :description="linkPageFormState.description"
        :logo="linkPageFormState.logo"
        :text-color="linkPageFormState.textColor"
        :links="
          linkPageFormState.links.map((link) => {
            return {
              ...link,
              id: 0,
            };
          })
        "
        :logo-size="linkPageFormState.logoSize"
        :font-type="linkPageFormState.fontType"
        :banner="linkPageFormState.banner"
        isPreview
      />
    </PhonePreview>
  </div>
</template>
<script lang="ts" setup>
// vue
import { onMounted, ComputedRef, computed, ref, PropType, Ref } from "vue";
import { useRouter } from "vue-router";

// store
import useAuthStore from "../../../stores/authStore";

// components
import AppForm from "../../../components/AppForm.vue";
import PhonePreview from "../../../components/PhonePreview.vue";
import AppSelect from "../../../components/AppSelect.vue";
import FormGroup from "../../../components/form/FormGroup.vue";
import AppInput from "../../../components/AppInput.vue";
import AppInputFile from "../../../components/AppInputFile.vue";
import Icon from "../../../components/Icon.vue";
import TableListLinks from "./TableListLinks.vue";
import AppButton from "../../../components/AppButton.vue";
import LinkPageView from "../../../views/public/LinkPage.vue";
import AppCheckbox from "../../../components/AppCheckbox.vue";
import Loader from "../../../components/loader/Loader.vue";
// @ts-ignore
import { FormWizard, TabContent } from "vue3-form-wizard";

// hooks
import useCompanies from "../../../hooks/useCompanies";
import linkPageFormValidations from "../../../validations/linkPages/linkPageFormValidations";
import useLinkPages from "../../../hooks/useLinkPage";
import useUser from "../../../hooks/useUser";
import usePortals from "../../../hooks/usePortals";

// services
import LinkPageService from "../../../services/linkPageService";

// types
import { SelectOptionsProp } from "../../../types/propsInputTypes";
import { LinkPageApiBodyRequest, LinkPage } from "../../../types/linkPage";

// constants
import { BACKGROUND_TYPES } from "../../../constants/portals";
import userRoles from "../../../constants/rolesUser";
import { FONT_TYPE_OPTIONS } from "../../../constants/fonts";

// utils
import notificationsUtils from "../../../utils/notificationsUtils";
import { createUrlImage } from "../../../helpers/image";

const props = defineProps({
  linkPage: {
    type: Object as PropType<LinkPage | null>,
    required: true,
  },
  captivePortalsProp: {
    type: Array as PropType<number[]>,
    default: () => [],
  },
});

const { push } = useRouter();

const saving = ref(false);
const oldLogo = ref("");
const oldBackgroudImage = ref("");
const isUpdateAction = ref(false);
const linkPageId = ref(0);
const { userLogged } = useAuthStore();
const { getCompanies, companies } = useCompanies();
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

const { getPortals, loadingPortals, pagePortals, perPagePortals, portals } =
  usePortals();

const { loadingLinkPages, getLinkPages, linkPages, getLinkPageById } =
  useLinkPages();
const { user, getUser } = useUser();

const { $v, linkPageFormState, resetLinkPageForm } = linkPageFormValidations();
resetLinkPageForm();
const captivePortals: Ref<number[]> = ref([]);

const createNewLink = (
  buttonColor: string,
  text: string,
  textColor: string,
  url: string
) => {
  return {
    buttonColor,
    text,
    textColor,
    url,
  };
};

const addLink = () => {
  linkPageFormState.links.push(createNewLink("#ffffff", "", "#000000", ""));
};

const setCaptivesPortals = (portals: number[]) => {
  captivePortals.value = portals;
};

const setLinkPage = async (linkPage: LinkPage) => {
  linkPageFormState.name = linkPage.name;
  linkPageFormState.companyId = linkPage.companyId;
  await handleChangeCompany();
  linkPageFormState.title = linkPage.title;
  linkPageFormState.description = linkPage.description;
  oldLogo.value = linkPage.logo;
  linkPageFormState.logo = createUrlImage(linkPage.logo);
  linkPageFormState.textColor = linkPage.textColor;
  linkPageFormState.backgroundColor = linkPage.backgroundColor;
  if (linkPage.backgroundImage) {
    linkPageFormState.backrgoundType = BACKGROUND_TYPES.IMAGE;
  } else {
    linkPageFormState.backrgoundType = BACKGROUND_TYPES.COLOR;
  }
  oldBackgroudImage.value = linkPage.backgroundImage ?? "";
  linkPageFormState.backgroundImage = createUrlImage(
    linkPage.backgroundImage ?? ""
  );
  linkPageFormState.links = linkPage.linkPageDetail;
  linkPageFormState.logoSize = linkPage.logoSize;
  linkPageFormState.fontType = linkPage.fontType;
  linkPageFormState.banner = linkPage.banner
    ? createUrlImage(linkPage.banner ?? "")
    : null;
  isUpdateAction.value = true;
  linkPageId.value = linkPage.id;

  if (props.captivePortalsProp.length > 0) {
    setCaptivesPortals(props.captivePortalsProp);
  }
};

const handleChangeCompany = async () => {
  pagePortals.value = 1;
  perPagePortals.value = 10000;
  await getPortals(
    pagePortals.value,
    perPagePortals.value,
    linkPageFormState.companyId
  );
};

const handleClickPortal = (portalId: number) => {
  const index = captivePortals.value.indexOf(portalId);
  if (index === -1) {
    captivePortals.value.push(portalId);
  } else {
    captivePortals.value.splice(index, 1);
  }
};

const copyLink = (index: number) => {
  const link = linkPageFormState.links[index];
  linkPageFormState.links.push(
    createNewLink(link.buttonColor, link.text, link.textColor, link.url)
  );
};

const save = async () => {
  saving.value = true;

  let logo = "";
  let backgroundImage = "";

  if (oldLogo.value !== linkPageFormState.logo) {
    logo = linkPageFormState.logo;
  } else {
    logo = oldLogo.value;
  }

  if (
    linkPageFormState.backgroundImage &&
    oldBackgroudImage.value !== linkPageFormState.backgroundImage
  ) {
    backgroundImage = linkPageFormState.backgroundImage;
  } else {
    backgroundImage = oldBackgroudImage.value;
  }

  const body: LinkPageApiBodyRequest = {
    linkPage: {
      name: linkPageFormState.name,
      title: linkPageFormState.title,
      description: linkPageFormState.description,
      logo: logo,
      textColor: linkPageFormState.textColor,
      backgroundColor: linkPageFormState.backgroundColor,
      backgroundImage: backgroundImage,
      linkPageDetail: linkPageFormState.links,
      logoSize: linkPageFormState.logoSize,
      fontType: linkPageFormState.fontType,
      banner: linkPageFormState.banner,
      company: {
        id: linkPageFormState.companyId,
      },
      backrgoundType: linkPageFormState.backrgoundType,
    },
    captivePortals: captivePortals.value,
  };
  let request = null;
  if (isUpdateAction.value) {
    request = LinkPageService.update(linkPageId.value, body);
  } else {
    request = LinkPageService.create(body);
  }

  request
    .then((res) => {
      notificationsUtils.success();
      push({
        name: "linkPages.index",
      });
    })
    .catch((err) => {
      notificationsUtils.error(err);
    })
    .finally(() => {
      saving.value = false;
    });
};

const handleValidateTabLinkPageSection = async () => {
  await $v.value.$touch();
  const {
    companyId,
    name,
    backgroundColor,
    backgroundImage,
    textColor,
    logo,
    logoSize,
    fontType,
    title,
    description,
  } = $v.value;
  if (
    companyId.$error ||
    name.$error ||
    backgroundColor.$error ||
    textColor.$error ||
    logo.$error ||
    logoSize.$error ||
    fontType.$error ||
    title.$error ||
    description.$error ||
    backgroundImage.$error
  ) {
    return false;
  }
  return true;
};

const handleValidateTabLinksSection = async () => {
  await $v.value.$touch();
  const { links } = $v.value;
  
  if (links.$model.length === 0) {
    notificationsUtils.error("Debe agregar al menos un enlace.");
    return false;
  } else {
    for (let i = 0; i < links.$model.length; i++) {
      const link = links.$model[i];
      if (link.buttonColor === "" || link.text === "" || link.url === "") {
        notificationsUtils.error("Debe completar todos los campos de los enlaces.");
        return false;
      }
    }
  }

  if (links.$error) {
    notificationsUtils.error("Debe completar todos los campos de los enlaces.");
    return false;
  }

  return true;
};

const handleValidateTabCaptivePortalSection = () => {
  return true;
};

onMounted(async () => {
  linkPageId.value = 0;
  isUpdateAction.value = false;
  if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
    await getCompanies();
  }

  if (props.linkPage) {
    // Get data for edit
    setLinkPage(props.linkPage);
  } else {
    // Get data of client, if user logged isn't super admin
    await getUser(Number(userLogged?.id));
  }
});
</script>
