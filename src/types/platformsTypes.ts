import { FieldPortal } from './fieldTypes';

export type Platform = {
  id: number;
  name: string;
}

export type PlatformResponse = {
  data: Platform[];
  error: null|string;
}

export type PlatformByUserResponse = {
  platformId: number;
  isUsed: boolean;
}

export type PlatformByUser = {
  platform: Platform;
  isActive: boolean;
}