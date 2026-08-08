<template>
  <div v-if="portal" class="col-span-12">
    <LoginLoyalty
      :bg-color="portal.backgroundColor"
      :bg-image="portal.backgroundImage"
      :button-color="portal.buttonColor"
      :button-text-color="portal.buttonTextColor"
      :logo="portal.logo"
      :text-color="portal.textColor"
      :welcome-message="portal.welcomeMessage"
      :logo-size="portal.logoSize"
      :fields="portal.fields"
      :mac-address="String(query.ap_mac)"
      ref="loginLoyaltyForm"
      @register="registerLoyalty"
      @login-success="loyaltyLoginSuccess"
      @user-not-regitered="
        showLoginLoyaltyForm = false;
        registerInLoyalty = true;
      "
      v-if="showLoginLoyaltyForm"
    />
    <PortalView
      v-show="registerInLoyalty || !showLoginLoyaltyForm"
      :bg-color="portal.backgroundColor"
      :bg-image="portal.backgroundImage"
      :button-color="portal.buttonColor"
      :button-text-color="portal.buttonTextColor"
      :logo="portal.logo"
      :text-color="portal.textColor"
      :welcome-message="portal.welcomeMessage"
      :fields="portal.fields"
      :loading="loading"
      :disabledButtonSubmit="loading || loadingClientIp || disabledPortal"
      :apply-policies-privacy="portal.usePrivacyPolicy"
      :policies-privacy="portal.company.privacyPolicy"
      :logo-size="portal.logoSize"
      :button-text="portal.buttonText"
      ref="viewPortalRef"
      @submit="submitPortal"
      @login-loyalty="
        showLoginLoyaltyForm = true;
        registerInLoyalty = false;
      "
      :register-in-loyalty="registerInLoyalty"
      :font-type="portal.fontType"
      :advertising-media="portal.advertisingMedia"
      :advertising-time="portal.advertisingTime"
      :use-ads="portal.useAds"
      @close-modal-advertising="sendRequestToConnect"
    />
    <div v-if="sendPlatformFormRequired">
      <form :action="formPlatformAction" method="post" ref="formPlatform">
        <input
          name="username"
          :value="formPlatformUsername"
          type="hidden"
          v-if="platformIdSelected == PLATFORMS.FORTINET"
        />
        <input
          name="user"
          :value="formPlatformUsername"
          type="hidden"
          v-if="platformIdSelected == PLATFORMS.ARUBA_NETWORK"
        />
        <input name="password" :value="formPlatformPassword" type="hidden" />
        <template v-for="formInput in formPlatformInputs">
          <input :name="formInput.key" :value="formInput.value" type="hidden" />
        </template>
      </form>
    </div>
  </div>
  <div class="col-span-12 align-middle powered-footer">
    <div class="text-center">
      <label class="font-semibold"
        >© 2023 Powered by
        <a href="https://linkup-ca.com" target="_blank">
          <img src="/images/ico-linkup.png" />
          LinkUp-ca
        </a></label
      >
    </div>
  </div>
</template>
<script lang="ts" setup>
// vue
import { ref, Ref, onMounted } from "vue";

// vue-router
import { useRouter } from "vue-router";

// services
import portalService from "../../services/portalService";
import portalConnectService from "../../services/portalAccessService";
import loyaltyIntegrationService from "../../services/loyaltyIntegrationService";

// types
import { Portal, PortalRequestBodyForConnect } from "../../types/portalTypes";
import { FieldFormPortal } from "../../types/fieldTypes";
import { LoyaltyMember } from "../../types/loyaltyIntegrationType";

// components
import PortalView from "./Portal.vue";
import LoginLoyalty from "./LoginLoyalty.vue";

// hooks
import useFieldTypes from "../../hooks/useFieldTypes";
import useClientIp from "../../hooks/useClientIp";

// utils
import notifications from "../../utils/notificationsUtils";
import { createUrlImage } from "../../helpers/image";
import ValidateEmail from "../../helpers/validateEmail";
import { FIELD_TYPES } from "../../constants/fieldTypes";
import Swal from "sweetalert2";
// @ts-ignore
import { UAParser } from "ua-parser-js";

// helpers
import { getTypeText } from "../../helpers/fieldTypes";
import { ResponseWifiAccess } from "../../types/connectionType";
import { welcomeMessageConnectionSuccess } from "../../helpers/portalCaptive";
import { getValueInput } from "../../helpers/loyaltyIntegration";

// constants
import { PLATFORMS } from "../../constants/platforms";
import {
  CUSTOMER_INTEGRATION_LOYALTY,
  ERROR_CODE,
} from "../../constants/customerIntegration";
import { LOYALTY_DEFAULT_INPUTS } from "../../constants/loyaltyInputs";
import { getFontFamily } from "../../constants/fonts";

const router = useRouter();
const { currentRoute } = router;
const { params, query } = currentRoute.value;

const messageError: Ref<string> = ref("");
const loading = ref(false);

const portal: Ref<Portal | null> = ref(null);
const { getFieldTypes, fieldTypes } = useFieldTypes();
const { clientIp, loadingClientIp, getClientIp } = useClientIp();

const platformIdSelected: Ref<number> = ref(0);
const sendPlatformFormRequired = ref(false);
const formPlatform = ref("");
const formPlatformUsername = ref("");
const formPlatformPassword = ref("");
const formPlatformInputs: Ref<{ key: string; value: string }[]> = ref([]);
const formPlatformAction = ref("");

const showWelcomeMessage = ref(false);
const autoRedirect = ref(false);
const viewPortalRef: Ref<InstanceType<typeof PortalView>> = ref(null as any);

const fullname = ref("");
const identification = ref("");

// loyalty integration
const useLoyaltyIntegration = ref(false);
const showLoginLoyaltyForm = ref(false);
const registerInLoyalty = ref(false);

// time for reconnect to portal
const limitTimeLeft: Ref<string> = ref("");

const disabledPortal = ref(false);

// add tag 'LinkUP.123' to head of document
const addTagLinkUp = () => {
  const head = document.getElementsByTagName("head")[0];
  const meta = document.createElement("meta");
  meta.name = "LinkUP.123";
  head.appendChild(meta);
};
addTagLinkUp();

if (query?.welcome === "true") {
  showWelcomeMessage.value = true;
}

if (query?.autoRedirect === "true") {
  autoRedirect.value = true;
}

if (query?.fullname) {
  fullname.value = String(query.fullname);
}

if (query?.dni) {
  identification.value = String(query.dni);
}

if (query?.limitTimeLeft) {
  limitTimeLeft.value = String(query.limitTimeLeft);
}

const notFound = () => {
  router.push({
    name: "notFound",
  });
};

const isValid = (fields: FieldFormPortal[]) => {
  if (showWelcomeMessage.value) {
    return true;
  }
  const existVoid = fields
    .filter(
      (f) =>
        ![FIELD_TYPES.DNI, FIELD_TYPES.PHONE, FIELD_TYPES.CHECK].includes(
          getTypeText(f.fieldTypeId, fieldTypes.value)
        )
    )
    .find((f) => !f.value);

  if (existVoid) {
    messageError.value =
      "Debe completar todos los campos del formulario para continuar.";
    return false;
  }

  const fieldEmails = fields.filter(
    (f) => getTypeText(f.fieldTypeId, fieldTypes.value) == "Email"
  );
  if (fieldEmails.length > 0) {
    for (let i = 0; i < fieldEmails.length; i++) {
      if (!ValidateEmail(fieldEmails[i].value)) {
        messageError.value = "Correo electrónico es inválido.";
        return false;
      }
    }
  }

  const dniInvalid = fields
    .filter(
      (f) => getTypeText(f.fieldTypeId, fieldTypes.value) == FIELD_TYPES.DNI
    )
    .find(
      (f) =>
        Number(f.text?.length ?? 0) < 6 ||
        Number(f.text?.length ?? 0) > 10 ||
        !f.code ||
        !f.value
    );

  if (dniInvalid) {
    messageError.value = "El campo de identificación es inválido.";
    return false;
  }

  const phoneInvalid = fields
    .filter(
      (f) => getTypeText(f.fieldTypeId, fieldTypes.value) == FIELD_TYPES.PHONE
    )
    .find((f) => f.text?.length != 7 || !f.code);

  if (phoneInvalid) {
    messageError.value = "El número de teléfono es inválido.";
    return false;
  }

  messageError.value = "";
  return true;
};

const showWelcomeMessageConnectionSuccess = async (
  responseData: ResponseWifiAccess
) => {
  await welcomeMessageConnectionSuccess(
    portal.value?.successTextTitle ?? "",
    portal.value?.successTextDescription ?? "",
    Number(portal.value?.maxSessionTime) / 60,
    portal.value?.logo ?? "",
    portal.value?.successTextButton ?? "",
    portal.value?.buttonColor ?? "",
    false,
    portal.value?.popUpBackgroundColor,
    portal.value?.textColor,
    getFontFamily(portal.value?.fontType ?? 2)
  );

  let { continue_url } = responseData.data;

  if (portal.value?.useLinkPage) {
    // parse continue url to variable
    const url = new URL(continue_url);
    // validate existe query param 'continue_url' in continue_url
    if (url.searchParams.has("continue_url")) {
      // get continue url
      const continueUrlPostAp = url.searchParams.get("continue_url") || "";
      if (continueUrlPostAp) {
        // if continueUrlPostAp has 'link-page' text
        if (continueUrlPostAp.includes("link-page")) {
          // get link page id
          let urlFinal = `${continueUrlPostAp}/${query.client_mac}`;
          if (fullname.value) {
            urlFinal += `/${fullname.value}`;
          }
          if (identification.value) {
            urlFinal += `/${identification.value}`;
          }
          // location.href = urlFinal;
          // change continue_url into url by urlFinal
          url.searchParams.set("continue_url", urlFinal);
          continue_url = decodeURIComponent(url.toString());
        }
      }
    } else {
      // url has 'link-page' text in path
      if (url.pathname.includes("link-page")) {
        // get link page id
        let urlFinal = `${url.pathname}/${query.client_mac}`;
        if (fullname.value) {
          urlFinal += `/${encodeURIComponent(fullname.value)}`;
        }
        if (identification.value) {
          urlFinal += `/${encodeURIComponent(identification.value)}`;
        }
        // change continue_url into url by urlFinal
        url.pathname = urlFinal;
        continue_url = decodeURIComponent(url.toString());
      }
    }
  }

  if (sendPlatformFormRequired.value) {
    formPlatformUsername.value = String(responseData.data.user);
    formPlatformPassword.value = String(responseData.data.password);
    formPlatformInputs.value.push({
      key: "4Tredir",
      value: continue_url,
    });
    formPlatformInputs.value.push({
      key: "url",
      value: continue_url,
    });
    formPlatformInputs.value.push({
      key: "continue_url",
      value: continue_url,
    });
    setTimeout(() => {
      // @ts-ignore
      formPlatform.value.submit();
    }, 500);
  } else {
    location.href = continue_url;
  }
};

const showReconnectMessage = async () => {
  // transform limitTimeLeft 00:59:06.7044098 to hours and minutes
  const hours = Number(limitTimeLeft.value.split(":")[0]);
  const minutes = Number(limitTimeLeft.value.split(":")[1]);
  let textTime = "";
  if (hours > 0) {
    textTime += `${hours} hora${hours > 1 ? "s" : ""}`;
  }
  if (minutes > 0) {
    textTime += `${hours > 0 ? " y " : ""}${minutes} minuto${
      minutes > 1 ? "s" : ""
    }`;
  }

  const message =
    portal.value?.alertReconnectionText.replace("%m", textTime) ?? "";

  await welcomeMessageConnectionSuccess(
    "",
    message,
    0,
    portal.value?.logo ?? "",
    "OK",
    portal.value?.buttonColor ?? "",
    false,
    portal.value?.popUpBackgroundColor,
    portal.value?.textColor,
    getFontFamily(portal.value?.fontType ?? 2)
  );

  disabledPortal.value = true;
};

const sendRequestToConnect = async (fieldsFormPortal: FieldFormPortal[]) => {
  loading.value = true;

  const fieldFullname = fieldsFormPortal.find(
    (f) => getTypeText(f.fieldTypeId, fieldTypes.value) == FIELD_TYPES.FULL_NAME
  );

  const fieldIdentification = fieldsFormPortal.find(
    (f) => getTypeText(f.fieldTypeId, fieldTypes.value) == FIELD_TYPES.DNI
  );

  if (fieldFullname && !fullname.value) {
    fullname.value = fieldFullname.value;
  }

  if (fieldIdentification && !identification.value) {
    identification.value = fieldIdentification.value;
  }

  if (registerInLoyalty.value) {
    const registeredInLoyalty = await submitForRegisterLoyalty(
      fieldsFormPortal
    );
    if (!registeredInLoyalty) {
      loading.value = false;
      return;
    }
  }

  const body: PortalRequestBodyForConnect = {
    macAddress: String(query.ap_mac),
    ConnectionDetail:
      showWelcomeMessage.value || registerInLoyalty.value
        ? []
        : fieldsFormPortal.map((f) => {
            return {
              fieldID: Number(f.id),
              valueField:
                getTypeText(f.fieldTypeId, fieldTypes.value) ==
                  FIELD_TYPES.CHECK && f.value
                  ? "SI"
                  : getTypeText(f.fieldTypeId, fieldTypes.value) ==
                      FIELD_TYPES.CHECK && !f.value
                  ? "NO"
                  : f.value,
            };
          }),
  };

  portalConnectService
    .sendUserForm(
      body,
      String(!query.login_url ? "n/a" : query.login_url).trim(),
      String(query.client_mac).trim(),
      String(clientIp.value).trim()
    )
    .then((response) => {
      notifications.success(
        "Accesso exitoso, espere, lo estamos redireccionando."
      );
      const responseData = response.data;
      if (!responseData.error) {
        showWelcomeMessageConnectionSuccess(responseData);
      }
    })
    .catch((error) => {
      notifications.error("Error: Intente más tarde.");
      loading.value = false;
    });
};

const submitPortal = async (fieldsFormPortal: FieldFormPortal[]) => {
  if (disabledPortal.value) {
    showReconnectMessage();
    return;
  }
  if (isValid(fieldsFormPortal)) {
    if (portal.value?.useAds) {
      viewPortalRef.value.watchAdvertising();
    } else {
      sendRequestToConnect(fieldsFormPortal);
    }
  } else {
    notifications.error(messageError.value);
  }
};

const welcomeMessageRedirect = () => {
  Swal.fire({
    text: "¡Espere un momento lo estamos redireccionando!",
    allowOutsideClick: false,
    imageUrl: portal.value?.logo,
    imageWidth: 180,
    allowEscapeKey: false,
    showConfirmButton: false,
    willOpen: () => {
      Swal.showLoading();
    },
  });
};

const welcomeMessage = async () => {
  const answer = await welcomeMessageConnectionSuccess(
    `¡Bienvenido de nuevo${fullname.value ? " " + fullname.value : ""}!`,
    portal.value?.alertWelcomeText ?? "",
    Number(portal.value?.maxSessionTime) / 60,
    portal.value?.logo ?? "",
    portal.value?.buttonText ?? "",
    portal.value?.buttonColor ?? "",
    false,
    portal.value?.popUpBackgroundColor,
    portal.value?.textColor,
    getFontFamily(portal.value?.fontType ?? 2)
  );
  if (answer.isConfirmed) {
    welcomeMessageRedirect();
    if (!autoRedirect.value) {
      setTimeout(() => {
        viewPortalRef.value.send();
      }, 1000);
    }
  }
};

const getPortal = async (id: number) => {
  try {
    const response = await portalService.getById(id);
    const p = response.data.data;
    portal.value = {
      ...p,
      backgroundImage: p.backgroundImage
        ? createUrlImage(p.backgroundImage)
        : null,
      logo: createUrlImage(p.logo),
      advertisingMedia: p.advertisingMedia
        ? createUrlImage(p.advertisingMedia)
        : null,
    };
    getFieldTypes();

    // Get if portal use loyalty integration
    useLoyaltyIntegration.value = portal.value.captivePortalIntegrations.some(
      (integration) =>
        integration.integrationCustomerId == CUSTOMER_INTEGRATION_LOYALTY
    );

    // validate time left for reconnect to portal
    if (limitTimeLeft.value != "") {
      showReconnectMessage();
    } else {
      if (!useLoyaltyIntegration.value) {
        showLoginLoyaltyForm.value = false;
        if (showWelcomeMessage.value) {
          welcomeMessage();
          if (autoRedirect.value) {
            setTimeout(() => {
              viewPortalRef.value.send();
            }, 5000);
          }
        }
      } else {
        showLoginLoyaltyForm.value = true;
      }
    }
  } catch {
    notFound();
  }
};

// force open chrome browser current url
const openChromeBrowser = async () => {
  /* await Swal.fire({
    title: `Navegador no compatible.`,
    html: `Esta aplicación se optimiza para Google Chrome. Haz clic en 'Ir a Chrome' para abrirlo en Chrome.`,
    confirmButtonText: "Ir a Chrome",
    allowOutsideClick: false,
    allowEscapeKey: false,
  }); */
  const link = `intent://${window.location.host}${window.location.pathname}${window.location.search}#Intent;scheme=http;package=com.android.chrome;end`;
  window.location.replace(link);
};

// validate browser function
const isValidateBrowser = async () => {
  let isMobile = false;
  // device detection
  if (
    /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(
      navigator.userAgent
    ) ||
    /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(
      navigator.userAgent.substr(0, 4)
    )
  ) {
    isMobile = true;
  }

  const parser = new UAParser();
  const { browser } = parser.getResult();
  const isAndroid = /Android/i.test(navigator.userAgent);
  // alert(`Navegador: ${browser?.name}, Version: ${browser?.version}, SO Android: ${isAndroid ? 'SI' : 'NO'}`);
  if (isMobile && isAndroid) {
    if (browser.name && browser.name.toLowerCase() !== "chrome") {
      await openChromeBrowser();
      return true;
    }
  }
  return true;
};

const getAndShowPortal = () => {
  if (
    !params?.id ||
    !query?.ap_mac ||
    !query?.client_mac ||
    query.client_ip === undefined ||
    query.client_ip === null ||
    !query.platformId
  ) {
    notFound();
  } else {
    if (query.client_ip) {
      clientIp.value = String(query.client_ip);
    } else {
      getClientIp();
    }
    platformIdSelected.value = Number(query.platformId);
    if (platformIdSelected.value == PLATFORMS.FORTINET) {
      sendPlatformFormRequired.value = true;
      formPlatformAction.value = String(query.login_url);
      formPlatformInputs.value.push({
        key: "magic",
        value: String(query.magic),
      });
      formPlatformInputs.value.push({
        key: "Submit",
        value: "Login",
      });
    } else if (platformIdSelected.value == PLATFORMS.ARUBA_NETWORK) {
      // isArubaNetwork.value = true;
      sendPlatformFormRequired.value = true;
      formPlatformAction.value = `https://${query?.login_url}/swarm.cgi`;
      formPlatformInputs.value.push({
        key: "cmd",
        value: "authenticate",
      });
      formPlatformInputs.value.push({
        key: "Submit",
        value: "Login",
      });
    }
    getPortal(Number(params.id));
  }
};

const registerLoyalty = () => {
  registerInLoyalty.value = true;
  showLoginLoyaltyForm.value = false;
};

const loyaltyLoginSuccess = () => {
  showWelcomeMessage.value = true;
  setTimeout(() => {
    viewPortalRef.value.send();
  }, 1000);
};

const submitForRegisterLoyalty = async (
  fieldsFormPortal: FieldFormPortal[]
): Promise<boolean> => {
  const loyaltyForm: LoyaltyMember = {
    CardNumber: "",
    FirstName: "",
    LastName: "",
    Email: "",
    DateOfBirth: "",
    MobilePhone: "",
  };
  LOYALTY_DEFAULT_INPUTS.forEach((input) => {
    const value = getValueInput(input.key, fieldsFormPortal);
    const key: keyof LoyaltyMember = input.key as keyof LoyaltyMember;
    loyaltyForm[key] = value;
  });
  try {
    const response = await loyaltyIntegrationService.createMember(
      loyaltyForm,
      String(query.ap_mac)
    );
    if (response.data.data.success) {
      return true;
    } else {
      const err = ERROR_CODE[response.data.data.resultCode];
      if (err) {
        notifications.error(err);
      } else {
        notifications.error("Error al registrar en el programa de lealtad.");
      }
      return false;
    }
  } catch {
    return false;
  }
};

onMounted(async () => {
  if (await isValidateBrowser()) {
    getAndShowPortal();
  }
});
</script>
