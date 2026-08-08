import { RoleType } from './roleTypes';
import { Company } from "./companyTypes";

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string;
  role: RoleType | null;
  token: string;
  company?: Company|null;
  isActive: boolean;
  passwordChangeRequired: boolean;
};

export type UserForm = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  profileImage: string|null;
  role: RoleType;
  passwordConfirmation: string;
  company: null|number;
}

export type UserCompanyRequest = {
  id: number;
}

export type UserRequest = {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  profileImage: string|null;
  role: RoleType;
  company: UserCompanyRequest|null;
}