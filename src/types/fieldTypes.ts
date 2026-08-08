export type FieldOptions = {
  text: string;
};

export type FieldForm = {
  fieldTypeId: number;
  label: string;
  options: FieldOptions[];
  key: null|string;
};

export type FieldFormPortal = FieldForm & {
  id?: number;
  value: string;
  code?: "";
  text?: "";
};

export type FieldPortal = FieldForm & {
  id: number;
};

export type FieldType = {
  id: number;
  name: string;
}

export type FielTypeResponse = {
  pageNumber: number;
  pageSize: number;
  total: number;
  succeeded: boolean;
  error: null|string;
  data: FieldType[];
};
