export type ReportFieldStatsItem = {
  option: string;
  count: number;
};

export type ResponseGetSelectableFieldStats = {
  data: ReportFieldStatsItem[];
};

export type ReportTotalAccessPointByclient = {
  captivePortalId: number;
  captivePortal: string;
  accessPointId: number;
  nameAccessPoint: string;
  macAddress: string;
  serial: string;
  countConnection: number;
};

export type ResponseGetTotalAccessPointByCompany = {
  data: ReportTotalAccessPointByclient[];
  succeeded: boolean;
  error: boolean;
}
