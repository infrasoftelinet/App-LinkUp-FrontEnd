import { FieldType } from './../types/fieldTypes';

export const getTypeText = (fieldTypeId: number, fieldTypes: FieldType[]) => {
  const fieldType = fieldTypes.find(f => f.id == fieldTypeId)
  if (fieldType) {
    return fieldType.name
  }
  return ""
}