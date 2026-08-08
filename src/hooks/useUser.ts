import { ref, Ref } from 'vue'
import userServices from '../services/userServices'
import { User } from '../types/userTypes'
import notificationsUtils from '../utils/notificationsUtils'

const useUser = () => {
  const user: Ref<User> = ref(<User>{})
  const loadingUser = ref(false)

  const getUser = async (id: number) => {
    loadingUser.value = true
    try{
      const response = await userServices.user(id)
      user.value = response.data.data
    } catch(error) {
      notificationsUtils.error()
    }
    loadingUser.value = false
  }

  return { user, loadingUser, getUser }
} 

export default useUser