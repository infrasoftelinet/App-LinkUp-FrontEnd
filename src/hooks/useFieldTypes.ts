import { ref, Ref } from 'vue'
import FieldTypeService from '../services/fieldTypeService'
import { FieldType } from '../types/fieldTypes'
import notificationsUtils from '../utils/notificationsUtils'

const useFieldTypes = () => {
  const fieldTypes: Ref<FieldType[]> = ref([])
  const loadingFieldTypes = ref(false)

  const getFieldTypes = async () => {
    loadingFieldTypes.value = true
    try{
      const response = await FieldTypeService.getAll()
      fieldTypes.value = response.data.data
    } catch(error) {
      notificationsUtils.error()
    }
    loadingFieldTypes.value = false
  }

  return { fieldTypes, loadingFieldTypes, getFieldTypes }
} 

export default useFieldTypes