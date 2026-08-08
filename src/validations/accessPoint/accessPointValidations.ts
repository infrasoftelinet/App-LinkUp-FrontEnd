import { computed, reactive } from "vue";

// types
import { AccessPointRequest } from "../../types/accessPoint";

// validations
import useVuelidate from "@vuelidate/core";
import {
  required,
  helpers,
  requiredIf,
  minValue,
  minLength,
} from "@vuelidate/validators";

// constants
import messagesValidations from "../../constants/messagesValidations";
import { PLATFORMS } from "../../constants/platforms";

const accessPointInit: AccessPointRequest = {
  accessPointFields: [],
  description: "",
  location: "",
  macAddress: "",
  serial: "",
  name: "",
  captivePortal: {
    id: 0,
  },
  locality: {
    id: 0,
  },
  platform: {
    id: 0,
  },
  platformApiKey: "",
  ubiquitiSiteId: "",
  platformPassword: "",
  ubiquitiUnifiVersion: "",
  ubiquitiUrlController: "",
  platformUser: "",
  ubiquitiUniFiOS: false,
  isActive: true,
  platformSecretKey: "",
  merakiLocationAPIToken: "",
};

const accessPointState = reactive({
  ...accessPointInit,
});

const rules = (state: AccessPointRequest) => {
  return computed(() => {
    return {
      description: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      location: {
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
      macAddress: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      serial: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      captivePortal: {
        id: {
          required: helpers.withMessage(
            messagesValidations.fieldRequired,
            required
          ),
          minValue: helpers.withMessage(
            messagesValidations.fieldRequired,
            minValue(1)
          ),
        },
      },
      locality: {
        id: {
          required: helpers.withMessage(
            messagesValidations.fieldRequired,
            required
          ),
          minValue: helpers.withMessage(
            messagesValidations.fieldRequired,
            minValue(1)
          ),
        },
      },    
      platform: {
        id: {
          required: helpers.withMessage(
            messagesValidations.fieldRequired,
            required
          ),
          minValue: helpers.withMessage(
            messagesValidations.fieldRequired,
            minValue(1)
          ),
        },
      },
      platformApiKey: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.platform.id == PLATFORMS.MERAKI || state.platform.id == PLATFORMS.ARUBA_NETWORK)
        ),
      },
      platformPassword: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.platform.id == PLATFORMS.UBIQUITI || state.platform.id == PLATFORMS.ARUBA_NETWORK)
        ),
      },
      ubiquitiSiteId: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.platform.id == PLATFORMS.UBIQUITI || state.platform.id == PLATFORMS.ARUBA_NETWORK)
        ),
      },
      ubiquitiUnifiVersion: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.platform.id == PLATFORMS.UBIQUITI)
        ),
      },
      ubiquitiUrlController: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.platform.id == PLATFORMS.UBIQUITI || state.platform.id == PLATFORMS.ARUBA_NETWORK)
        ),
      },
      platformUser: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.platform.id == PLATFORMS.UBIQUITI || state.platform.id == PLATFORMS.ARUBA_NETWORK)
        ),
      },
      platformSecretKey: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.platform.id == PLATFORMS.ARUBA_NETWORK)
        ),
      },
      merakiLocationAPIToken: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.platform.id == PLATFORMS.MERAKI)
        ),
      }
    };
  });
};

const accessPointFormValidation = () => {
  const $v = useVuelidate(rules(accessPointState), accessPointState);

  const resetAccessPointForm = () => {
    accessPointState.id = undefined;
    accessPointState.accessPointFields = [];
    accessPointState.description = "";
    accessPointState.location = "";
    accessPointState.macAddress = "";
    accessPointState.macAddress = "";
    accessPointState.name = "";
    accessPointState.serial = "";
    accessPointState.locality = {
      id: 0,
    };     
    accessPointState.captivePortal = {
      id: 0,
    }; 
    accessPointState.platform = {
      id: 0,
    };
    accessPointState.platformApiKey = "";
    accessPointState.ubiquitiSiteId = "";
    accessPointState.ubiquitiUnifiVersion = "";
    accessPointState.ubiquitiUrlController = "";
    accessPointState.platformUser = "";
    accessPointState.platformPassword = "";
    accessPointState.platformSecretKey = "";
    accessPointState.merakiLocationAPIToken = "";
    accessPointState.ubiquitiUniFiOS = false;
    $v.value.$reset();
  };
  return {
    $v,
    accessPointState,
    resetAccessPointForm,
  };
};

export default accessPointFormValidation;
