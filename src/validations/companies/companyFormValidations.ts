import { computed, reactive } from "vue";

// types
import { CompanyForm } from "../../types/companyTypes";

// validations
import useVuelidate from "@vuelidate/core";
import { required, helpers, requiredIf, numeric } from "@vuelidate/validators";

// constants
import messagesValidations from "../../constants/messagesValidations";

const companyInit: CompanyForm = {
  code: '',
  fiscalCode: 'V-',
  fiscalName: '',
  fiscalNumber: 0,
  maxWifiHotspotQuantity: 0,
  isActive: true,
  name: '',
  privacyPolicy: '',
  useLinkPage: false,
  integrationBaseUrl: '',
  integrationCustomer: 0,
  integrationApiKey: ''
};

const companyFormState = reactive({
  ...companyInit,
});

const rules = (state: CompanyForm) => {
  return computed(() => {
    return {
      name: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      code: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      fiscalCode: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      fiscalName: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      fiscalNumber: {
        numeric: helpers.withMessage(
          messagesValidations.fieldRequired,
          numeric
        ),
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      integrationCustomer: {
        numeric: helpers.withMessage(
          messagesValidations.fieldRequired,
          numeric
        ),
      },
      integrationBaseUrl: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.integrationCustomer > 0)
        ),
      },
      integrationApiKey: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(state.integrationCustomer > 0)
        ),
      }
    };
  });
};

const companyFormValidation = () => {
  const $v = useVuelidate(rules(companyFormState), companyFormState);
  
  const resetCompanyForm = () => {
    $v.value.name.$model = companyInit.name
    $v.value.code.$model = companyInit.code
    $v.value.fiscalCode.$model = companyInit.fiscalCode
    $v.value.fiscalName.$model = companyInit.fiscalName
    $v.value.fiscalNumber.$model = companyInit.fiscalNumber
    companyFormState.maxWifiHotspotQuantity = 0
    $v.value.$reset()
  };
  return {
    $v,
    companyFormState,
    resetCompanyForm,
  };
};

export default companyFormValidation;
