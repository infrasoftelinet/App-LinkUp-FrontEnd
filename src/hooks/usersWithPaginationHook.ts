import { ref, Ref } from 'vue'
import userServices from '../services/userServices'
import { User } from '../types/userTypes'
import notificationsUtils from '../utils/notificationsUtils'

const useUsersWithPagination = () => {
  const users: Ref<User[]> = ref([])
  const loadingUsers = ref(false)
  const totalUsers = ref(0)
  const pageUsers = ref(1)
  const perPageUsers = ref(10)

  const getUsersWithPagination = async (page = 1, perPage = 10, companyId: number|null = null, name: string|null = null) => {
    loadingUsers.value = true
    try{
      users.value = []
      const _companyId = companyId ? companyId : null
      const response = await userServices.users(page, perPage, _companyId, name)
      users.value = response.data.data
      totalUsers.value = response.data.total
      pageUsers.value = page
      perPageUsers.value = perPage
    } catch(error) {
      notificationsUtils.error()
    }
    loadingUsers.value = false
  }

  return { users, loadingUsers, getUsersWithPagination, totalUsers, pageUsers, perPageUsers }
} 

export default useUsersWithPagination