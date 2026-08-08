import { computed, reactive } from "vue";

// types
import { LinkPageForm } from "../../types/linkPage";

// validations
import useVuelidate from "@vuelidate/core";
import {
  required,
  helpers,
  minLength,
  requiredIf,
} from "@vuelidate/validators";

// constants
import messagesValidations from "../../constants/messagesValidations";
import { BACKGROUND_TYPES } from "../../constants/portals";
import colors from "tailwindcss/colors";

const linkPageInit: LinkPageForm = {
  backrgoundType: BACKGROUND_TYPES.COLOR,
  backgroundColor: "#ffffff",
  backgroundImage: "",
  companyId: 0,
  links: [],
  logo: "",
  textColor: "#000000",
  title: "",
  description: "",
  logoSize: 100,
  fontType: 2,
  banner: null,
  name: ""
};

let linkPageFormState = reactive({
  ...linkPageInit,
});

const rules = (state: LinkPageForm) => {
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
      links: {
        minLength: helpers.withMessage(
          "Debe al menos un link.",
          minLength(1)
        ),
        required: helpers.withMessage(
          "Debe al menos un link.",
          required
        ),
      },
      logo: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      title: {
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
      description: {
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
      logoSize: {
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
    };
  });
};

const linkPageFormValidation = () => {
  const $v = useVuelidate(rules(linkPageFormState), linkPageFormState);

  const resetLinkPageForm = async (companyId: number = 0) => {
    linkPageFormState.links = [];
    linkPageFormState.logo = "";
    linkPageFormState.textColor = "#000000";
    linkPageFormState.title = "";
    linkPageFormState.description = "";
    linkPageFormState.logoSize = 100;
    linkPageFormState.fontType = 2;
    linkPageFormState.backrgoundType = BACKGROUND_TYPES.COLOR;
    linkPageFormState.backgroundColor = "#ffffff";
    linkPageFormState.backgroundImage = "";
    linkPageFormState.companyId = companyId;
    linkPageFormState.banner = null;
    linkPageFormState.name = "";
    return true;
  };
  return {
    $v,
    linkPageFormState,
    resetLinkPageForm,
  };
};

export default linkPageFormValidation;
