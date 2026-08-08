import {
  LOGIN_INPUT_NAME,
  PHONE_INPUT_NAME,
  EMAIL_INPUT_NAME,
  LAST_NAME_INPUT_NAME,
  FIRST_NAME_INPUT_NAME,
  DATE_OF_BIRTH_INPUT_NAME,
} from "../constants/loyaltyInputs";
import { ErrorCode } from "../constants/customerIntegration"

export type BodyRequestSearchMember = {
  macAddress: string;
  userId: string;
};

export type ResponseSearchMember = {
  data: {
    userExist: boolean;
  };
  succeeded: boolean;
  error: null | string;
};

export type LoyaltyMember = {
  [LOGIN_INPUT_NAME]: string;
  [PHONE_INPUT_NAME]: string;
  [EMAIL_INPUT_NAME]: string;
  [FIRST_NAME_INPUT_NAME]: string;
  [LAST_NAME_INPUT_NAME]: string;
  [DATE_OF_BIRTH_INPUT_NAME]: string;
};

export type BodyRequestCreateMember = {
  macAddress: string;
  loyaltyMember: LoyaltyMember & {
    NationalId: string;
  };
};

export type ResponseCreateMember = {
  data: {
    success: boolean;
    resultCode: keyof ErrorCode;
  };
  succeeded: boolean;
  error: null | string;
};
