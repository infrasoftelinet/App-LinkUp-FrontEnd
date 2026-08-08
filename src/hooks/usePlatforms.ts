import { ref, Ref } from 'vue'
import PlatformServices from '../services/platformServices'
import { Platform } from '../types/platformsTypes'
import notificationsUtils from '../utils/notificationsUtils'

const usePlatforms = () => {
  const platforms: Ref<Platform[]> = ref([])
  const loadingPlatforms = ref(false)

  const getPlatforms = async () => {
    loadingPlatforms.value = true
    try{
      const response = await PlatformServices.getAll()
      platforms.value = response.data.data
    } catch(error) {
      notificationsUtils.error()
    }
    loadingPlatforms.value = false
  }

  return { platforms, loadingPlatforms, getPlatforms }
} 

export default usePlatforms