import { computed } from 'vue'

// types
import { LoginForm } from '../../types/auth/loginTypes'

// validations
import useVuelidate from '@vuelidate/core'
import { required, email } from '@vuelidate/validators'

// constants
import messagesValidations from '../../constants/messagesValidations'

const rules = computed(() => {
  return {
    email: {
      required: {
        ...required,
        $message: messagesValidations.fieldRequired
      },
      email: {
        ...email,
        $message: messagesValidations.emailInvalid
      }
    },
    password: {
      required: {
        ...required,
        $message: messagesValidations.fieldRequired
      }
    }
  }
})

const createValidation = (state: LoginForm) => {
  return useVuelidate(rules, state)
}

export default createValidation