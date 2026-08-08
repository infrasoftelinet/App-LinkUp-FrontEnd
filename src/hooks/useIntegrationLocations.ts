import { ref, Ref } from 'vue'
import IntegrationLocationService from '../services/integrationLocationService'
import { IntegrationLocation } from '../types/IntegrationLocationTypes'
import notificationsUtils from '../utils/notificationsUtils'

const useIntegrationLocation = () => {
  const integrationsLocation: Ref<IntegrationLocation[]> = ref([])
  const loadingIntegrationLocations = ref(false)

  const getIntegrationsLocations = async () => {
    loadingIntegrationLocations.value = true
    try{
      const response = await IntegrationLocationService.getAll()
      integrationsLocation.value = response.data.data
    } catch(error) {
      notificationsUtils.error()
    }
    loadingIntegrationLocations.value = false
  }

  return { integrationsLocation, getIntegrationsLocations, loadingIntegrationLocations }
} 

export default useIntegrationLocation