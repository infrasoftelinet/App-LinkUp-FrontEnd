import { ref, Ref } from 'vue'
import companiesService from '../services/companyServices'
import { Company } from '../types/companyTypes'
import notificationsUtils from '../utils/notificationsUtils'

const useCompaniesWithPagination = () => {
  const companies: Ref<Company[]> = ref([])
  const loadingCompanies = ref(false)
  const totalCompanies = ref(0)
  const pageCompanies = ref(1)
  const perPageCompanies = ref(10)

  const getCompaniesWithPagination = async (page = 1, perPage = 10) => {
    loadingCompanies.value = true
    pageCompanies.value = page
    perPageCompanies.value = perPage
    try{
      companies.value = []
      const response = await companiesService.companies(pageCompanies.value, perPageCompanies.value)
      companies.value = response.data.data
      totalCompanies.value = response.data.total
    } catch(error) {
      notificationsUtils.error()
    }
    loadingCompanies.value = false
  }

  return { companies, loadingCompanies, getCompaniesWithPagination, totalCompanies, pageCompanies, perPageCompanies }
} 

export default useCompaniesWithPagination