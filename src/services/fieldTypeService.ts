import { AxiosResponse } from 'axios'
import { FielTypeResponse } from '../types/fieldTypes'
import api from './apiServices'


const baseUrl = 'FieldType'

export default {
  getAll: (): Promise<AxiosResponse<FielTypeResponse, any>> => api.get(baseUrl, { pageNumber: 1, pageSize: 10000 }),
}