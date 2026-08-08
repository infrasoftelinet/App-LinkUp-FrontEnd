import { ref, Ref } from 'vue'
import IntegrationCustomerService from '../services/integrationCustomerService'
import { IntegrationCustomer } from '../types/IntegrationCustomerTypes'
import notificationsUtils from '../utils/notificationsUtils'

const useIntegrationCustomers = () => {
  const integrationsCustomers: Ref<IntegrationCustomer[]> = ref([])
  const loadingIntegrationCustomers = ref(false)

  const getIntegrationsCustomers = async () => {
    loadingIntegrationCustomers.value = true
    try{
      const response = await IntegrationCustomerService.getAll()
      integrationsCustomers.value = response.data.data
    } catch(error) {
      notificationsUtils.error()
    }
    loadingIntegrationCustomers.value = false
  }

  return { integrationsCustomers, getIntegrationsCustomers, loadingIntegrationCustomers }
} 

export default useIntegrationCustomers