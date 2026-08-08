import { computed, reactive } from "vue";

// types
import { PortalForm } from "../../types/portalTypes";

// validations
import useVuelidate from "@vuelidate/core";
import {
  required,
  helpers,
  minLength,
  requiredIf,
  url,
  integer,
} from "@vuelidate/validators";

// constants
import messagesValidations from "../../constants/messagesValidations";
import { BACKGROUND_TYPES } from "../../constants/portals";
import colors from "tailwindcss/colors";

const portalInit: PortalForm = {
  backrgoundType: BACKGROUND_TYPES.COLOR,
  backgroundColor: "#ffffff",
  backgroundImage: "",
  companyId: null,
  fields: [],
  logo: "",
  maxSessionTime: 3000,
  name: "",
  url: "",
  welcomeMessage: "",
  textColor: "#000000",
  buttonColor: colors.blue[500],
  buttonTextColor: colors.slate[100],
  usePrivacyPolicy: true,
  logoSize: 100,
  useLinkPage: false,
  presentationFrequencyForm: 0,
  buttonText: "Enviar",
  successTextTitle: '¡Acceso exitoso!',
  successTextDescription: '¡Recuerde que dispone de %m minutos de Internet!<br/>¡Que disfrutes tu estadía en la tienda!',
  alertWelcomeText: 'Nos alegra ver que te has conectado anteriormente a nuestra red. Para hacerte la experiencia aún más rápida y sencilla, hemos desbloqueado tu acceso a Internet. ¡Que disfrutes tu estadía en la tienda! <br/>¡Recuerde que dispone de %m minutos de Internet!',
  successTextButton: 'Continuar',
  captivePortalIntegrations: [],
  popUpBackgroundColor: "#ffffff",
  fontType: 1,
  macConnectionsLimitHours: 0,
  alertReconnectionText: '<b>¡Aún es muy pronto para volverte a conectar!,</b><br/>Debes esperar %m para poder conectarte nuevamente.',
  useAds: false,
  advertisingMedia: "",
  advertisingTime: 1,
};

let portalFormState = reactive({
  ...portalInit,
});

const rules = (state: PortalForm) => {
  return computed(() => {
    return {
      backgroundColor: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.backrgoundType == BACKGROUND_TYPES.COLOR)
        ),
      },
      backgroundImage: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.backrgoundType == BACKGROUND_TYPES.IMAGE)
        ),
      },
      companyId: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      fields: {
        minLength: helpers.withMessage(
          "Debe al menos un campo de formulario al portal.",
          minLength(1)
        ),
        required: helpers.withMessage(
          "Debe al menos un campo de formulario al portal.",
          required
        ),
      },
      logo: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      logoSize: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      maxSessionTime: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      name: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      url: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
        url: helpers.withMessage(messagesValidations.invalidUrl, url),
      },
      welcomeMessage: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      textColor: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      buttonText: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      successTextDescription: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      successTextTitle: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      alertWelcomeText: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(Number(state.presentationFrequencyForm) > 0)
        ),
      },
      alertReconnectionText: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      successTextButton: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      fontType: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      popUpBackgroundColor: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      macConnectionsLimitHours: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
        integer: helpers.withMessage(
          messagesValidations.invalidNumber,
          integer
        ),
      },
      advertisingMedia: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.useAds)
        ),
      },
      advertisingTime: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.useAds)
        ),
        integer: helpers.withMessage(
          messagesValidations.invalidNumber,
          integer
        ),
      },
    };
  });
};

const portalFormValidation = () => {
  const $v = useVuelidate(rules(portalFormState), portalFormState);

  const resetPortalForm = async () => {
    portalFormState = reactive({
      ...portalInit,
    });
    $v.value.fields.$model = [];
    $v.value.$reset();
    return true;
  };
  return {
    $v,
    portalFormState,
    resetPortalForm,
  };
};

export default portalFormValidation;
