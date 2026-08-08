import { AxiosResponse } from 'axios'
import { PlatformResponse, PlatformByUserResponse } from '../types/platformsTypes'
import api from './apiServices'


const baseUrl = 'platforms'

export default {
  getAll: (): Promise<AxiosResponse<PlatformResponse, any>> => api.get(baseUrl, { pageNumber: 1, pageSize: 10000 }),
  getPlatformsByUser: (): Promise<AxiosResponse<PlatformByUserResponse[], any>> => api.get(`${baseUrl}/get-platforms-by-user`),
}