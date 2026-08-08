import { ref, Ref } from 'vue'
import companiesService from '../services/companyServices'
import { Company } from '../types/companyTypes'
import notificationsUtils from '../utils/notificationsUtils'

const useCompanies = () => {
  const companies: Ref<Company[]> = ref([])
  const loadingCompanies = ref(false)

  const getCompanies = async () => {
    loadingCompanies.value = true
    try{
      const response = await companiesService.companies(1, 100000)
      companies.value = response.data.data
    } catch(error) {
      notificationsUtils.error()
    }
    loadingCompanies.value = false
  }

  return { companies, loadingCompanies, getCompanies }
} 

export default useCompanies