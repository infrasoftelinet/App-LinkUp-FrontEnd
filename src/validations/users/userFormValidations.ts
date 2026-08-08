import { computed, reactive } from "vue";

// types
import { UserForm } from "../../types/userTypes";

// validations
import useVuelidate from "@vuelidate/core";
import { required, email, helpers, sameAs, requiredIf } from "@vuelidate/validators";

// constants
import messagesValidations from "../../constants/messagesValidations";
import rolesUser from "../../constants/rolesUser";

const userInit: UserForm = {
  email: "",
  lastName: "",
  firstName: "",
  password: "",
  passwordConfirmation: "",
  profileImage: null,
  role: {
    id: 0,
    name: "",
  },
  company: null
};

const userFormState = reactive({
  ...userInit,
});

const rules = (state: UserForm, actionForm: 'create'|'edit' = 'create') => {
  return computed(() => {
    return {
      email: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
        email: helpers.withMessage(
          messagesValidations.emailInvalid,
          email
        ),
      },
      password: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(actionForm == 'create')
        ),
      },
      firstName: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      lastName: {
        required: helpers.withMessage(
          messagesValidations.fieldRequired,
          required
        ),
      },
      role: {
        id: {
          required: helpers.withMessage(
            messagesValidations.fieldRequired,
            required
          ),
        }
      },
      company: {
        requiredIf: helpers.withMessage(messagesValidations.fieldRequired, requiredIf(state.role && state.role.id !=  rolesUser.ADMIN_ROL.id))
      },
      passwordConfirmation: {
        requiredIf: helpers.withMessage(
          messagesValidations.fieldRequired,
          requiredIf(actionForm == 'create')
        ),
        sameAs: helpers.withMessage(
          "Las contraseña no coinciden.",
          sameAs(state.password)
        ),
      },
    };
  });
};

const userFormValidation = (actionForm: 'create'|'edit') => {
  const $v = useVuelidate(rules(userFormState, actionForm), userFormState);
  
  const resetUserForm = () => {
    $v.value.email.$model = userInit.email
    $v.value.firstName.$model = userInit.firstName
    $v.value.lastName.$model = userInit.lastName
    $v.value.password.$model = userInit.password
    $v.value.passwordConfirmation.$model = userInit.passwordConfirmation
    $v.value.role.$model = userInit.role
    userFormState.profileImage = null
    $v.value.$reset()
  };
  return {
    $v,
    userFormState,
    resetUserForm,
  };
};

export default userFormValidation;
