import { AxiosResponse } from "axios";
import { LinkDetailClickPost } from "../types/linkPage";
import api from "./apiServices";

const baseUrl = "LinkPageAccessReport";

export default {
  clickLink: (
    body: LinkDetailClickPost
  ): Promise<AxiosResponse<LinkDetailClickPost, any>> => api.post(baseUrl, body),
};
