import { FieldForm, FieldFormPortal } from "./../types/fieldTypes";
import {
  LOYALTY_DEFAULT_INPUTS,
  LOGIN_INPUT_NAME,
  PHONE_INPUT_NAME
} from "../constants/loyaltyInputs";
import { LoyaltyMember } from "../types/loyaltyIntegrationType";

export const isFieldLoyalty = (field: FieldForm): boolean => {
  return LOYALTY_DEFAULT_INPUTS.some((input) => input.key == field.key);
};

export const getLabelLoginInput = (
  fieldsCaptivePortal: FieldForm[]
): string => {
  const field = fieldsCaptivePortal.find(
    (field) => field.key == LOGIN_INPUT_NAME
  );
  return field ? field.label : "";
};

export const getValueInput = (
  key: string,
  fieldsCaptivePortal: FieldFormPortal[]
): string => {
  const field = fieldsCaptivePortal.find((field) => field.key == key);
  let value = "";
  if (field) {
    value = field.value;
    if (key == LOGIN_INPUT_NAME) {
      value = formatDniToCardNumber(value);
    }
    if (key == PHONE_INPUT_NAME) {
      value = formatPhoneToString(value);
    }
  }
  return value.trim();
};

export const formatDniToCardNumber = (dni: string) => {
  return dni.replace("-", "").replace(" ", "");
};

export const formatPhoneToString = (phone: string) => {
  return phone
    .replace("-", "")
    .replace(" ", "")
    .replace("(", "")
    .replace(")", "");
};

export const completeAndGetDni = (dni: string): string => {
  const dniType = dni.slice(0, 1);
  let cardNumber = dni.slice(1);
  if (cardNumber.length < 8) {
    const zeros = "0".repeat(8 - cardNumber.length);
    cardNumber = zeros + cardNumber;
  }
  return `${dniType}${cardNumber}`;
}
