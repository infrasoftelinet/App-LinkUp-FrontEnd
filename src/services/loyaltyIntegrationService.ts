import { AxiosResponse } from "axios";
import {
  BodyRequestSearchMember,
  ResponseSearchMember,
  BodyRequestCreateMember,
  ResponseCreateMember,
  LoyaltyMember,
} from "../types/loyaltyIntegrationType";
import api from "./apiServices";

const baseUrl = "LoyaltyIntegration";

export default {
  searchMember: (
    macAddress: string,
    dni: string
  ): Promise<AxiosResponse<ResponseSearchMember, any>> => {
    const cardNumber = dni;
    const body: BodyRequestSearchMember = {
      macAddress,
      userId: cardNumber,
    };
    return api.post(`${baseUrl}/search-member`, body);
  },
  createMember: (
    loyaltyForm: LoyaltyMember,
    macAddress: string
  ): Promise<AxiosResponse<ResponseCreateMember, any>> => {
    const cardNumber = `${loyaltyForm.CardNumber.trim()
      .replace("-", "")
      .replace("(", "")
      .replace(")", "")}`;
    const body: BodyRequestCreateMember = {
      macAddress,
      loyaltyMember: {
        CardNumber: cardNumber,
        DateOfBirth: loyaltyForm.DateOfBirth,
        Email: loyaltyForm.Email,
        FirstName: loyaltyForm.FirstName,
        LastName: loyaltyForm.LastName,
        MobilePhone: loyaltyForm.MobilePhone.slice(1),
        NationalId: cardNumber,
      },
    };
    return api.post(`${baseUrl}/create-member`, body);
  },
};
