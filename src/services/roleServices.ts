import { AxiosResponse } from 'axios'
import { RoleResponse } from "../types/roleTypes";
import api from './apiServices'


const baseUrl = 'roles'

export default {
  getAll: (): Promise<AxiosResponse<RoleResponse, any>> => api.get(baseUrl),
}