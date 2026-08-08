import { Company } from "./companyTypes";
import { Portal } from "./portalTypes";

export type LinkPageDetail = {
  text: string;
  textColor: string;
  buttonColor: string;
  url: string;
};

export type LinkPageDetailApi = LinkPageDetail & {
  id: number;
};

type LinkPageBase = {
  name: string;
  logo: string;
  logoSize: number;
  fontType: number;
  title: string;
  description: string;
  textColor: string;
  backrgoundType: number;
  backgroundColor: string | null;
  backgroundImage: string | null;
  banner: string | null;
};

export type LinkPageForm = LinkPageBase & {
  companyId: number;
  links: LinkPageDetail[];
};

export type LinkPageAPi = LinkPageBase & {
  id: number;
  company: Company;
  linkPageDetail: LinkPageDetailApi[];
};

export type LinkPageAPiGetAll = {
  captivePortals: number[];
  linkPage: LinkPageAPi;
};

export type LinkPageAPiGetById = {
  captivePortals: Portal[];
  linkPage: LinkPageAPi;
};

export type LinkPage = LinkPageBase & {
  id: number;
  companyId: number;
  company: Company;
  linkPageDetail: LinkPageDetailApi[];
};

export type LinkPageApiBodyRequest = {
  linkPage: LinkPageBase & {
    company: { id: number };
    linkPageDetail: LinkPageDetail[];
  };
  captivePortals: number[];
};

export type LinkDetailClickPost = {
  linkPageId: number;
  linkPageDetailId: number;
  clientMac: string;
  fullname: string;
  dni: string;
};

export type LinkPageDetailClickApi = LinkDetailClickPost & {
  id: number;
  date: string;
};

export type LinkPageReportCounterResponse = {
  linkPageId: number;
  linkPage: LinkPage;
  details: {
    linkPageDetailId: number;
    linkPageDetail: LinkPageDetailApi;
    count: number;
  }[];
};
