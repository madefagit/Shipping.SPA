
export interface FieldPermissionsDto {
  fields: FieldPermissionDto[];
}

export interface FieldPermissionDto {
  fieldCode: string;
  visible: boolean;
  editable: boolean;
  isRequired: boolean;
}

export interface AppFieldsDto {
  code: string;
  label: string;
}
 