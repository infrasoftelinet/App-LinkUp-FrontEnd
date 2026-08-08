import { User } from "../userTypes";

export type LoginForm = {
  email: string;
  password: string;
  remember: boolean;
};

export type LoginUser = {
  email: string;
  password: string;
}

export type LoginResponse = {
  data: User;
  error: string
}