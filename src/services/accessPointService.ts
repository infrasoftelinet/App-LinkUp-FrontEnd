import { AxiosResponse } from "axios";
import {
  AccessPointRequest,
  AccessPointResponseGetAll,
  AccessPointResponse
} from "../types/accessPoint";
import api from "./apiServices";

const baseUrl = "AccessPoints";

export default {
  getAll: (
    page = 1,
    perPage = 10,
    nameOrMac: string | null = null,
    isActiveFilter: boolean | null = null,
    companyId: number | null,
    locationId: number | null
  ): Promise<AxiosResponse<AccessPointResponseGetAll, any>> =>
    api.get(baseUrl, {
      pageNumber: page,
      pageSize: perPage,
      nameOrMac: nameOrMac,
      isActiveFilter: isActiveFilter,
      companyId,
      localityId: locationId && locationId > 0 ? locationId : null,
    }),
  create: (body: AccessPointRequest): Promise<AxiosResponse<any>> =>
    api.post(baseUrl, body),
  update: (
    body: AccessPointRequest
  ): Promise<AxiosResponse<AccessPointRequest, any>> => api.put(baseUrl, body),
  delete: (id: number): Promise<AxiosResponse> =>
    api.delete(`${baseUrl}/${id}`),
  getByPortalId: (portal_id: number): Promise<AxiosResponse> =>
    api.get(`${baseUrl}/get-all-by-captive-portal-id/${portal_id}`),
  activate: (id: number): Promise<AxiosResponse> =>
    api.putParams(`${baseUrl}/Activate?id=${id}`),
  deactivate: (id: number): Promise<AxiosResponse> =>
    api.putParams(`${baseUrl}/Deactivate?id=${id}`),
  getAllByLocalityAndCaptivePortal: (captivePortalId: number, locationId: number): Promise<AxiosResponse<AccessPointResponse>> => api.get(`${baseUrl}/get-all-by-locality-and-captive-portal?localityId=${locationId}&captivePortalId=${captivePortalId}`)
};
