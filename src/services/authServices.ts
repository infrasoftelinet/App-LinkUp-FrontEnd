import { AxiosResponse } from "axios";
import { LoginUser, LoginResponse } from "../types/auth/loginTypes";
import api from "./apiServices";

const baseUrl = "auth";

export default {
  login: (login: LoginUser): Promise<AxiosResponse<LoginResponse, any>> =>
    api.post(baseUrl, login),
  forgotPassword: (email: string): Promise<AxiosResponse<any, any>> =>
    api.post(`users/password-recovery?email=${email}`, {}),
};
