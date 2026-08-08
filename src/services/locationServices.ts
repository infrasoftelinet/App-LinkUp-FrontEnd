import { AxiosResponse } from "axios";
import {
  LocationResponse,
  LocationGroupedWithAccessPointsPaginated,
  LocationRequest,
} from "../types/locationTypes";
import api from "./apiServices";

const baseUrl = "Localities";

export default {
  location: (id: number): Promise<AxiosResponse<LocationResponse, any>> =>
    api.get(`${baseUrl}/${id}`),
  locations: (
    companyId: number | undefined,
    page: number,
    perPage: number,
    platformId: number | undefined
  ): Promise<AxiosResponse> =>
    api.get(
      `${baseUrl}/GetByCompanyId?pageNumber=${page}&pageSize=${perPage}${
        companyId && !isNaN(Number(companyId)) && companyId > 0
          ? "&companyId=" + companyId
          : ""
      }${platformId ? "&platformId=" + platformId : ""}`
    ),
  create: (
    body: LocationRequest
  ): Promise<AxiosResponse<LocationResponse, any>> => api.post(baseUrl, body),
  update: (
    body: LocationRequest
  ): Promise<AxiosResponse<LocationResponse, any>> => api.put(baseUrl, body),
  delete: (id: number): Promise<AxiosResponse> =>
    api.delete(`${baseUrl}/${id}`),
  activate: (id: number): Promise<AxiosResponse> =>
    api.putParams(`${baseUrl}/Activate?id=${id}`),
  deactivate: (id: number): Promise<AxiosResponse> =>
    api.putParams(`${baseUrl}/Deactivate?id=${id}`),
  getLocalitiesGroupedWithAccessPoints: (
    companyId: number,
    page: number,
    perPage: number,
    isActive: boolean,
    platformId: number | undefined = undefined
  ): Promise<AxiosResponse<LocationGroupedWithAccessPointsPaginated, any>> =>
    api.get(
      `${baseUrl}/aps-grouped-by-locality?companyId=${companyId}&pageNumber=${page}&pageSize=${perPage}&isActive=${isActive}${
        platformId ? "&platformId=" + platformId : ""
      }`
    ),
};
