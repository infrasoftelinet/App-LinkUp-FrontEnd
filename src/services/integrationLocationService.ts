import { AxiosResponse } from 'axios'
import { IntegrationLocation } from '../types/IntegrationLocationTypes'
import api from './apiServices'


const baseUrl = 'IntegrationLocation'

export default {
  getAll: (): Promise<AxiosResponse<{ data: IntegrationLocation[], error: string|null, }, any>> => api.get(baseUrl, { pageNumber: 1, pageSize: 10000 }),
}