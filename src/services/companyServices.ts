import { AxiosResponse } from 'axios'
import { CompanyResponse, CompaniesWithPaginationResponse, CompanyRequest } from '../types/companyTypes'
import api from './apiServices'


const baseUrl = 'companies'

export default {
  company: (id: number): Promise<AxiosResponse<CompanyResponse, any>> => api.get(`${baseUrl}/${id}`),
  companies: (page: number, perPage: number): Promise<AxiosResponse<CompaniesWithPaginationResponse, any>> => api.get(baseUrl, { pageNumber: page, pageSize: perPage}),
  create: (body: CompanyRequest): Promise<AxiosResponse<CompanyResponse, any>> => api.post(baseUrl, body),
  update: (body: CompanyRequest): Promise<AxiosResponse<CompanyResponse, any>> => api.put(baseUrl, body),
  delete: (id: number): Promise<AxiosResponse> => api.delete(`${baseUrl}/${id}`),
  activate: (id: number): Promise<AxiosResponse> => api.putParams(`${baseUrl}/Activate?id=${id}`),
  deactivate: (id: number): Promise<AxiosResponse> => api.putParams(`${baseUrl}/Deactivate?id=${id}`)
}