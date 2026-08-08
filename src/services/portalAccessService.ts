import { AxiosResponse } from "axios";
import { PortalRequestBodyForConnect } from "../types/portalTypes";
import { SortType } from "../types/pagination";
import {
  ResponseGetConnections,
  ResponseWifiAccess,
  ResponseTotalAndDateLastConnection,
  ResponseGetConnectionsReport,
} from "../types/connectionType";
import api from "./apiServices";

const baseUrl = "Connections";

export default {
  getConnections: (
    client: number,
    wifiHotspotId: number,
    accessPointId: number | null,
    initialDate: string | null,
    finalDate: string | null,
    page = 1,
    perPage = 10,
    localityId: number | null = null,
    sortBy: string = "",
    sortType: SortType = "asc",
    clientMac: string | undefined = undefined
  ): Promise<AxiosResponse<ResponseGetConnectionsReport, any>> =>
    api.get(baseUrl, {
      companyId: client,
      captivePortalId: wifiHotspotId,
      accessPointId,
      pageNumber: page,
      pageSize: perPage,
      initialDate,
      finalDate,
      localityId: localityId && localityId > 0 ? localityId : null,
      orderBy: sortType.toUpperCase(),
      orderByColumn: sortBy,
      clientMac,
    }),
  getConnectionsReport: (
    client: number,
    wifiHotspotId: number,
    accessPointId: number | null,
    initialDate: string | null,
    finalDate: string | null,
    page = 1,
    perPage = 10,
    localityId: number | null = null,
    sortBy: string = "",
    sortType: SortType = "asc",
    clientMac: string | undefined = undefined
  ): Promise<AxiosResponse<ResponseGetConnections, any>> =>
    api.get(`${baseUrl}/get-captive-portal-report`, {
      companyId: client,
      captivePortalId: wifiHotspotId,
      accessPointId,
      pageNumber: page,
      pageSize: perPage,
      initialDate,
      finalDate,
      localityId: localityId && localityId > 0 ? localityId : null,
      orderBy: sortType.toUpperCase(),
      orderByColumn: sortBy,
      clientMac,
    }),
  sendUserForm: (
    body: PortalRequestBodyForConnect,
    login_url: string,
    client_mac: string,
    client_ip: string
  ): Promise<AxiosResponse<ResponseWifiAccess, any>> =>
    api.post(
      `${baseUrl}?login_url=${login_url}&client_mac=${client_mac}&client_ip=${client_ip}`,
      body
    ),
  getTotalAndLastDateConnectionByMac: (
    companyId: number,
    mac: string
  ): Promise<AxiosResponse<ResponseTotalAndDateLastConnection, any>> =>
    api.get(`${baseUrl}/get-total-and-last-date-connection-by-mac`, {
      companyId,
      mac,
    }),

  validateIfCaptivePortalHasAnyConnection: (
    captivePortalId: number
  ): Promise<AxiosResponse<boolean, any>> =>
    api.get(`${baseUrl}/validate-if-captive-portal-has-any-connection`, {
      captivePortalId,
    }),
};
