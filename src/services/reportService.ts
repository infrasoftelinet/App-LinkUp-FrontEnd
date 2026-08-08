import { Pagination } from "./../types/pagination";
import { AxiosResponse } from "axios";
import {
  ResponseGetSelectableFieldStats,
  ResponseGetTotalAccessPointByCompany,
} from "../types/reportTypes";
import {
  LinkPageDetailClickApi,
  LinkPageReportCounterResponse,
} from "../types/linkPage";
import api from "./apiServices";
import {
  DEVICE_TYPE,
  OPERATING_SYSTEM,
  BROWSER,
  LOCALITY,
} from "../constants/techOptions";

const baseUrl = "Reports";

export default {
  getSelectableFieldStats: (
    wifiHotspotId: number,
    fieldId: number,
    initialDate: string,
    finalDate: string,
    accessPointId: number | null = null
  ): Promise<AxiosResponse<ResponseGetSelectableFieldStats, any>> =>
    api.get(`${baseUrl}/get-selectable-field-stats`, {
      captivePortalId: wifiHotspotId,
      accessPointId,
      fieldId,
      initialDate,
      finalDate,
    }),
  getClientTechStats: (
    captivePortalId: number,
    graphOption: typeof DEVICE_TYPE | typeof OPERATING_SYSTEM | typeof BROWSER | typeof LOCALITY,
    initialDate: string,
    finalDate: string,
    accessPointId: number | null = null,
    localityId: number | null = null,
    clientMac: string | null = null
  ): Promise<AxiosResponse<ResponseGetSelectableFieldStats, any>> =>
    api.get(`${baseUrl}/client-device-stats`, {
      captivePortalId,
      accessPointId,
      graphOption,
      initialDate,
      finalDate,
      localityId,
      clientMac,
    }),
  getLinkPageAccessReport: (
    linkPageId: number,
    initialDate: string,
    finalDate: string
  ): Promise<
    AxiosResponse<Pagination & { data: LinkPageReportCounterResponse }, any>
  > =>
    api.get(`${baseUrl}/get-linkPage-Access-Report`, {
      linkPageId,
      initialDate,
      finalDate,
    }),
  getLinkPageAccessReportUser: (
    linkPageDetailId: number,
    page: number,
    perPage: number,
    initialDate: string,
    finalDate: string
  ): Promise<
    AxiosResponse<Pagination & { data: LinkPageDetailClickApi[] }, any>
  > =>
    api.get(`${baseUrl}/get-linkPage-Access-Report-User`, {
      linkPageDetailId,
      pageNumber: page,
      pageSize: perPage,
      initialDate,
      finalDate,
    }),
  getAccessPointByCompany: (
    companyId: number
  ): Promise<AxiosResponse<ResponseGetTotalAccessPointByCompany>> =>
    api.get(
      `${baseUrl}/get-accesspoint-bycompany-withtotalconnection?companyId=${companyId}`
    ),
};
