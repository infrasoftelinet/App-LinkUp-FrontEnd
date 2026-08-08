import { tokenType } from "./../config/app";
import axios from "../config/axios";
import { getToken } from "../helpers/authHelpers";

axios.interceptors.request.use((request) => {
  const token = getToken();
  if (token) {
    request.headers = {
      ...request.headers,
      Authorization: `${tokenType} ${token}`,
    };
  }
  return request;
});

export default {
  get: (url: string, params?: object) =>
    axios.get(url, {
      params: params,
    }),
  post: (url: string, body: object) => axios.post(url, body),
  put: (url: string, body: object) => axios.put(url, body),
  putParams: (url: string, params?: object) =>
  axios.put(url, {
    params: params,
  }),
  delete: (url: string) => axios.delete(url),
};
