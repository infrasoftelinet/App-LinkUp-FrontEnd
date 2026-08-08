import { AxiosResponse } from "axios";
import {
  UserInformationResponse,
  ConnectionsWithPurchasesReport,
} from "../types/IntegrationReportTypes";
import api from "./apiServices";

const baseUrl = "IntegrationReports";

export default {
  getUserInformationByDni: (
    dni: string,
    companyId: number
  ): Promise<
    AxiosResponse<{ data: UserInformationResponse; error: string | null }, any>
  > => api.get(baseUrl, { dni, companyId }),
  getIntegrationreport: (
    companyId: number,
    captivePortalId: number,
    initialDate: string,
    finalDate: string,
    page: number = 1,
    perPage: number = 10,
    accessPointId: number | null = null
  ): Promise<
    AxiosResponse<{
      data: ConnectionsWithPurchasesReport[];
      error: string | null;
      succeeded: boolean;
      total: number;
    }>
  > =>
    api.get(`${baseUrl}/get-sales-by-client`, {
      companyId,
      captivePortalId,
      initialDate,
      finalDate,
      pageNumber: page,
      pageSize: perPage,
      accessPointId,
    }),
};
