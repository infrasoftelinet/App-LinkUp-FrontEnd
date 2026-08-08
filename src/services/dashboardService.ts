import { AxiosResponse } from "axios";
import {
  DashboardAdminGeneralResponse,
  DashboardCompanyCounterByDay,
  ResponseConnectionsByRangeDate,
  ResponseTechnologies,
  ResponseDataForHours,
} from "../types/dashboardTypes";
import api from "./apiServices";

const baseUrl = "Dashboard";

export default {
  getAdminCounterGeneral: (): Promise<
    AxiosResponse<DashboardAdminGeneralResponse, any>
  > => api.get(`${baseUrl}/get-admin-dashboard`),
  getCompanyCounterByDate: (
    date: string,
    portal: number
  ): Promise<AxiosResponse<DashboardCompanyCounterByDay, any>> =>
    api.get(`${baseUrl}/get-company-dashboard`, {
      date: date,
      captivePortalId: portal,
    }),
  getConnectionsByRange: (
    portalId: number,
    startDate: string,
    endDate: string,
    accessPointId: string = "",
    localityId: number | null = null
  ): Promise<AxiosResponse<ResponseConnectionsByRangeDate, any>> =>
    api.get(`${baseUrl}/get-connections-between-dates-by-company`, {
      captivePortalId: portalId,
      initialDate: startDate,
      finalDate: endDate,
      accessPointId: accessPointId,
      localityId,
    }),
  getDataTecnologies: (
    portalId: number
  ): Promise<AxiosResponse<ResponseTechnologies, any>> =>
    api.get(`${baseUrl}/get-values-per-day-for-cake-graphs`, {
      captivePortalId: portalId,
    }),
  getDataConnectionForHours: (
    portalId: number,
    startDate: string
  ): Promise<AxiosResponse<ResponseDataForHours, any>> =>
    api.get(`${baseUrl}/get-connections-per-hour-of-the-day`, {
      captivePortalId: portalId,
      date: startDate,
    }),
  getOnlineUsers: (
    portalId: number
  ): Promise<
    AxiosResponse<
      {
        error: null | string;
        data: { count: number; platformId: number };
        succeeded: boolean;
      },
      any
    >
  > => api.get(`${baseUrl}/get-online-users`, { captivePortalId: portalId }),
};
