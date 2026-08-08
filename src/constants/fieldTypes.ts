import { SelectOptionItemProp } from "../types/propsInputTypes";


export const FIELD_TYPES = {
  TEXT: "Text",
  NUMBER: "Number",
  SELECT: "Select",
  EMAIL: "Email",
  DATE: "Date",
  PHONE: "Phone",
  CHECK: "Check",
  DNI: "DNI",
  FULL_NAME: "FullName"
};

export const FIELD_TYPES_OPTIONS: SelectOptionItemProp[] = [
  {
    text: 'Documento de identidad',
    value: FIELD_TYPES.DNI
  },
  {
    text: 'Texto de identificación',
    value: FIELD_TYPES.FULL_NAME
  },
  {
    text: "Alfanumérico",
    value: FIELD_TYPES.TEXT,
  },
  {
    text: "Email",
    value: FIELD_TYPES.EMAIL,
  },
  {
    text: "Numérico",
    value: FIELD_TYPES.NUMBER,
  },
  {
    text: "Selección",
    value: FIELD_TYPES.SELECT,
  },
  {
    text: "Fecha",
    value: FIELD_TYPES.DATE,
  },
  {
    text: "Telefónico",
    value: FIELD_TYPES.PHONE,
  },
  {
    text: 'Check',
    value: FIELD_TYPES.CHECK
  }
];
