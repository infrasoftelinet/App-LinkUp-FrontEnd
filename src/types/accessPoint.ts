import { Platform } from './platformsTypes';
import { FieldPortal } from "./fieldTypes";
import { Portal } from "./portalTypes";
import { Location } from "./locationTypes";
export type AccessPointBase = {
  name: string;
  macAddress: string;
  serial: string;
  location: string;
  description: string;
  isActive: boolean;
  platformApiKey: string;
  platformSecretKey: string;
  platformUser: string;
  platformPassword: string;
  ubiquitiSiteId: string;
  ubiquitiUnifiVersion: string;
  ubiquitiUrlController: string;
  ubiquitiUniFiOS: boolean;
  merakiLocationAPIToken: string;
};

export type AccessPoint = AccessPointBase & {
  id: number;
  captivePortal: Portal;
  locality: Location;
  platform: Platform;
};

export type AccessPointFieldRequest = {
  id?: number;
  value: string;
  field: FieldPortal;
};

export type AccessPointRequest = AccessPointBase & {
  id?: number;
  captivePortal: {
    id: number;
  };
  locality: {
    id: number;
  }; 
  accessPointFields: AccessPointFieldRequest[];
  platform: {
    id: number;
  };
};

export type AccessPointResponseGetAll = {
  data: AccessPoint[];
  pageNumber: number;
  pageSize: number;
  total: number;
  error: string;
};

export type AccessPointResponse = {
  data: AccessPoint[];
  error: string|null;
  succeeded: boolean;
}
