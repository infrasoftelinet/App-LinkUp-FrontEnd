export type CompanyBase = {
  name: string;
  code: string;
  fiscalName: string;
  isActive: boolean;
  maxWifiHotspotQuantity: number;
  privacyPolicy: string;
  useLinkPage: boolean;
  integrationCustomer: number;
  integrationBaseUrl: string;
  integrationApiKey: string;
}

export type Company = CompanyBase & {
  id: number;
  fiscalId: string;
}

export type CompaniesWithPaginationResponse = {
  data: Company[];
  pageNumber: number;
  pageSize: number;
  total: number;
  error: string|null;
}

export type CompanyResponse = {
  data: Company;
  error: string|null;
}

export type CompanyRequest = CompanyBase & {
  id?: number;
  fiscalId: string;
}

export type CompanyForm = CompanyBase & {
  fiscalCode: string;
  fiscalNumber: number;
}