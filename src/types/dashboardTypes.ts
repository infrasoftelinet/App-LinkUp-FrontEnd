import { Connection } from "./connectionType";

export type DashboardAdminGeneralResponse = {
  totalCompanies: number;
  totalCaptivePortal: number;
  totalAccessPoint: number;
  totalConnections: number;
};

export type DashboardCompanyCounterByDay = {
  totalDailyConnection: number;
  totalNewUsers: number;
  totalAccessPointByCaptivePortal: number;
  totalHistoryConnections: number;
  totalLocalities: number;
};

export type ResponseConnectionsByRangeDate = {
  data: Connection[];
  error: null | string;
};

type TechnologyInfo = {
  name: string;
  total: number;
};

export type TechnologyDataResponse = {
  browserCount: TechnologyInfo[];
  deviceCount: TechnologyInfo[];
  operatingSystemCount: TechnologyInfo[];
};

export type ResponseTechnologies = {
  data: TechnologyDataResponse;
  error: null | string;
};

export type ItemConnectionDataByHour = {
  date: string;
  hour: number;
  count: number;
};

export type ResponseDataForHours = {
  data: {
    connectionsCount: number;
    timeInterval: ItemConnectionDataByHour[];
  };
  error: null;
};
