import { AxiosResponse } from "axios";
import axios from "../config/axios";

export default {
  connect: (
    loginUrl: string,
    username: string,
    password: string,
    magic: string
  ): Promise<AxiosResponse<AxiosResponse, any>> =>
    axios.post(loginUrl, { username, password, magic, Submit: 'Login' }),
};
