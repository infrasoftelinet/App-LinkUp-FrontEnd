import { AxiosResponse } from 'axios'
import { User, UserRequest } from '../types/userTypes'
import api from './apiServices'


const baseUrl = 'users'

type UserResponse = {
  data: User,
  error: string
}

type UsersResponse = {
  data: User[];
  pageNumber: number;
  pageSize: number;
  total: number;
  error: string
}

export default {
  user: (id: number): Promise<AxiosResponse<UserResponse, any>> => api.get(`${baseUrl}/${id}`),
  users: (page: number, perPage: number, companyId: number|null = null, name: string|null = null): Promise<AxiosResponse<UsersResponse, any>> => api.get(baseUrl, { pageNumber: page, pageSize: perPage, companyId, name}),
  create: (body: UserRequest): Promise<AxiosResponse<UserResponse, any>> => api.post(baseUrl, body),
  update: (body: UserRequest): Promise<AxiosResponse<UserResponse, any>> => api.put(baseUrl, body),
  delete: (id: number): Promise<AxiosResponse<UserResponse, any>> => api.delete(`${baseUrl}/${id}`),
  activate: (id: number): Promise<AxiosResponse> => api.putParams(`${baseUrl}/Activate?id=${id}`),
  deactivate: (id: number): Promise<AxiosResponse> => api.putParams(`${baseUrl}/Deactivate?id=${id}`),
  changeStatus: (id:number, status: boolean): Promise<AxiosResponse> => {
    console.log('changeStatus', id, status)
    if (status) {
      return api.putParams(`${baseUrl}/Activate?id=${id}`)
    } else {
      return api.putParams(`${baseUrl}/Deactivate?id=${id}`)
    }
  }
}