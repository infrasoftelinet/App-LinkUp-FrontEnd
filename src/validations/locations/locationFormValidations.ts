import { computed, reactive } from "vue";

// types
import { LocationForm } from "../../types/locationTypes";

// validations
import useVuelidate from "@vuelidate/core";
import { required, helpers, requiredIf, numeric } from "@vuelidate/validators";

// constants
import messagesValidations from "../../constants/messagesValidations";

const locationInit: LocationForm = {
  name: '',
  description: '',
  companyId: null,
  companyName:'',
  isActive: true
};

const locationFormState = reactive({
  ...locationInit,
});

const rules = (state: LocationForm) => {
  return computed(() => {
    return {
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
      companyId: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      }     
    };
  });
};

const locationFormValidation = () => {
  const $v = useVuelidate(rules(locationFormState), locationFormState);
  
  const resetLocationForm = () => {
    $v.value.name.$model = locationInit.name
    $v.value.description.$model = locationInit.description
    $v.value.companyId.$model = locationInit.companyId
    $v.value.$reset()
  };
  return {
    $v,
    locationFormState,
    resetLocationForm,
  };
};

export default locationFormValidation;
