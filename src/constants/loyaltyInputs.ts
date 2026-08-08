import { FIELD_TYPES } from "./fieldTypes";

export const LOYALTY_DEFAULT_INPUTS = [
  {
    type: FIELD_TYPES.DNI,
    label: "Documento de identidad",
    required: true,
    placeholder: "Ingrese su documento de identidad",
    key: "CardNumber",
  },
  {
    type: FIELD_TYPES.EMAIL,
    label: "Email",
    required: true,
    placeholder: "Ingrese su email",
    key: "Email",
  },
  {
    type: FIELD_TYPES.FULL_NAME,
    label: "Nombre",
    required: true,
    placeholder: "Ingrese su nombre",
    key: "FirstName",
  },
  {
    type: FIELD_TYPES.TEXT,
    label: "Apellido",
    required: true,
    placeholder: "Ingrese su apellido",
    key: "LastName",
  },
  {
    type: FIELD_TYPES.DATE,
    label: "Fecha de nacimiento",
    required: true,
    placeholder: "Ingrese su fecha de nacimiento",
    key: "DateOfBirth",
  },
  {
    type: FIELD_TYPES.PHONE,
    label: "Teléfono",
    required: true,
    placeholder: "Ingrese su teléfono",
    key: "MobilePhone",
  },
];

export const LOGIN_INPUT_NAME = "CardNumber";
export const PHONE_INPUT_NAME = "MobilePhone";
export const EMAIL_INPUT_NAME = "Email";
export const FIRST_NAME_INPUT_NAME = "FirstName";
export const LAST_NAME_INPUT_NAME = "LastName";
export const DATE_OF_BIRTH_INPUT_NAME = "DateOfBirth";