import { AxiosResponse } from "axios";
import {
  LinkPageApiBodyRequest,
  LinkPageAPi,
  LinkPageAPiGetAll,
  LinkPageAPiGetById
} from "../types/linkPage";
import { Pagination } from "../types/pagination";
import api from "./apiServices";

const baseUrl = "LinkPage";

export default {
  getAll: (
    page: number,
    perPage: number,
    companyId: number | undefined = undefined,
    name: string = ""
  ): Promise<
    AxiosResponse<Pagination & { data: LinkPageAPiGetAll[] }, any>
  > => {
    return api.get(baseUrl, {
      pageNumber: page,
      pageSize: perPage,
      companyId,
      name,
    });
  },
  getByCompany: (
    companyId: number | null,
    page: number,
    perPage: number
  ): Promise<
    AxiosResponse<
      Pagination & { data: LinkPageAPiGetById[] } & { validationFlag: boolean },
      any
    >
  > =>
    api.get(`${baseUrl}/get-by-company/${companyId}`, {
      pageNumber: page,
      pageSize: perPage,
    }),
  create: (
    body: LinkPageApiBodyRequest
  ): Promise<AxiosResponse<LinkPageAPi, any>> => api.post(baseUrl, body),
  update: (
    id: number,
    body: LinkPageApiBodyRequest
  ): Promise<AxiosResponse<LinkPageAPi, any>> =>
    api.put(`${baseUrl}`, { ...body, linkPage: { ...body.linkPage, id } }),
  getById: (
    id: number
  ): Promise<
    AxiosResponse<
      { error: string; succeeded: boolean; data: LinkPageAPiGetById },
      any
    >
  > => api.get(`${baseUrl}/${id}`),
  delete: (
    id: number
  ): Promise<AxiosResponse<{ error: string; succeeded: boolean }, any>> =>
    api.delete(`${baseUrl}/${id}`),
};
