import { Company } from "./companyTypes";
import { FieldForm, FieldPortal } from "./fieldTypes";
import { LinkPage } from "./linkPage";
import { Platform } from "./platformsTypes";

export type CaptivePortalIntegration = {
  id: number;
  integrationCustomerId: number;
};

export type PortalBase = {
  name: string;
  url: string;
  logo: string;
  logoSize: number;
  welcomeMessage: string;
  textColor: string;
  backrgoundType: number;
  backgroundColor: string | null;
  backgroundImage: string | null;
  maxSessionTime: number;
  buttonColor: string;
  buttonTextColor: string;
  buttonText: string;
  fields: FieldForm[];
  usePrivacyPolicy: boolean;
  useLinkPage: boolean;
  presentationFrequencyForm: number;
  successTextTitle: string;
  successTextDescription: string;
  alertWelcomeText: string;
  successTextButton: string;
  fontType: number;
  popUpBackgroundColor: string;
  captivePortalIntegrations: CaptivePortalIntegration[];
  linkPageId?: number | null;
  linkPage?: LinkPage;
  macConnectionsLimitHours: number;
  alertReconnectionText: string;
  useAds: boolean;
  advertisingMedia: string | null;
  advertisingTime: number;
};

export type Portal = PortalBase & {
  id: number;
  company: Company;
  date: string;
  fields: FieldPortal[];
};

export type PortalForm = PortalBase & {
  id?: number;
  companyId: number | null;
};

export type PortalRequest = {
  captivePortal: PortalBase & {
    id?: number;
    company: {
      id: number;
    };
  };
  accessPoints: number[];
};

export type PortalResponseGet = {
  data: Portal[];
  pageNumber: number;
  pageSize: number;
  total: number;
};

export type PortalResponseGetById = {
  data: Portal;
  error: string;
};

export type PortalRequestBodyForConnect = {
  macAddress: string;
  ConnectionDetail: {
    fieldID: number;
    valueField: string;
  }[];
};
