import { AxiosResponse } from 'axios'
import { IntegrationCustomer } from '../types/IntegrationCustomerTypes'
import api from './apiServices'


const baseUrl = 'IntegrationCustomer'

export default {
  getAll: (): Promise<AxiosResponse<{ data: IntegrationCustomer[], error: string|null, }, any>> => api.get(baseUrl, { pageNumber: 1, pageSize: 10000 }),
}