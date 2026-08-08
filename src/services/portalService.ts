import { AxiosResponse } from "axios";
import {
  PortalRequest,
  PortalResponseGet,
  PortalResponseGetById,
} from "../types/portalTypes";
import { AccessPointResponseGetAll } from "../types/accessPoint";
import api from "./apiServices";

const baseUrl = "CaptivePortal";

export default {
  getAll: (
    page = 1,
    perPage = 10,
    companyId: number | null = null
  ): Promise<AxiosResponse<PortalResponseGet, any>> =>
    api.get(baseUrl, { pageNumber: page, pageSize: perPage, companyId }),
  getById: (id: number): Promise<AxiosResponse<PortalResponseGetById, any>> =>
    api.get(`${baseUrl}/${id}`),
  save: (body: PortalRequest): Promise<AxiosResponse<any>> =>
    api.post(baseUrl, body),
  udpate: (body: PortalRequest): Promise<AxiosResponse<any>> =>
    api.put(baseUrl, body),
  delete: (id: number): Promise<AxiosResponse<any>> =>
    api.delete(`${baseUrl}/${id}`),
  getAccessPoints: (
    id: number
  ): Promise<AxiosResponse<AccessPointResponseGetAll, any>> =>
    api.get(`${baseUrl}/${id}/AccessPoints`),
  getAccessPointsAssigned: (
    id: number
  ): Promise<AxiosResponse<{ data: PortalRequest }, any>> =>
    api.get(`${baseUrl}/captive-portal-with-access-points-list/${id}`),
};
