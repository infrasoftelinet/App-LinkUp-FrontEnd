import { AccessPoint } from "./accessPoint";

export type LocationBase = {
  name: string;
  description: string;
  companyId: null;
  companyName: string;
  isActive: true;
};

export type Location = LocationBase & {
  id: number;
};

export type LocationWithPaginationResponse = {
  data: Location[];
  pageNumber: number;
  pageSize: number;
  total: number;
  error: string | null;
};

export type LocationResponse = {
  data: Location;
  error: string | null;
};

export type LocationRequest = LocationBase & {
  id?: number;
};

export type LocationForm = LocationBase;

export type LocationGroupedWithAccessPoints = {
  locality: Location;
  accessPoints: AccessPoint[];
};

export type LocationGroupedWithAccessPointsPaginated = {
  pageNumber: number;
  pageSize: number;
  total: number;
  error: string | null;
  data: LocationGroupedWithAccessPoints[];
}
