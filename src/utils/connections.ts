import { ConnectionDetail } from "../types/connectionType";
import { FieldPortal } from "../types/fieldTypes";

export const createHeaderName = (columnName: string) => {
  return `portal ${columnName}`.toLocaleLowerCase().split(" ").join("_");
};

export const getValueField = (
  fieldConnection: ConnectionDetail[],
  field: FieldPortal
) => {
  const value = fieldConnection.find((f) => f.fieldId == field.id);
  return value ? value.valueField : "";
};
