import { AccessPoint } from "./accessPoint";
import { FieldPortal } from "./fieldTypes";

export type ConnectionDetail = {
  id: number;
  fieldId: number;
  field: FieldPortal;
  valueField: string;
  captivePortalId: number;
};

export type Connection = {
  id: number;
  browserName: string;
  deviceType: string;
  operatingSystem: string;
  userMacAddress: string;
  clientIp: string;
  connectionDate: string;
  captivePortalId: number;
  connectionDetail: ConnectionDetail[];
};

export type ResponseGetConnections = {
  data: Connection[];
  pageNumber: number;
  pageSize: number;
  total: number;
};

export type ConectionReport = {
  connectionDate: string;
  captivePortalName: string;
  accessPointName: string;
  apMacAddress: string;
  description: string;
  location: string;
  localityName: string;
  userMacAddress: string;
  clientIp: string;
  deviceType: string;
  operatingSystem: string;
  browserName: string;
  queryCount: number;
};

export type ResponseGetConnectionsReport = {
  pageNumber: number;
  pageSize: number;
  total: number;
  data: ConectionReport[];
};

export type ResponseWifiAccess = {
  data: {
    continue_url: string;
    password?: string;
    user?: string;
  };
  error: null | string;
  succeeded: boolean;
};

export type ResponseTotalAndDateLastConnection = {
  data: {
    totalConnection: number;
    lastDateConnection: string;
  };
  error: null | string;
  succeeded: boolean;
};
