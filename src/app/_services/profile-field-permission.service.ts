import { Injectable, signal } from "@angular/core";
import { AppFieldsDto, FieldPermissionsDto } from "../_models/field-permissions.model";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment.development";

@Injectable({ providedIn: 'root' })
export class ProfileFieldPermissionService {

  baseUrl = environment.apiUrl + '/profiles';

  private readonly _appFields = signal<AppFieldsDto[]>([]);
  appFields = this._appFields.asReadonly();

  private readonly _permissions = signal<FieldPermissionsDto | null>(null);
  permissions = this._permissions; // 👈 PUBLIC SIGNAL

  constructor(private http: HttpClient) { }

  load(profileCode: string) {
    this.http
      .get<FieldPermissionsDto>(this.baseUrl + `/field-permissions/${profileCode}`)
      .subscribe(data => this._permissions.set(data));
  }

  save(profileCode: string) {
    return this.http.post(this.baseUrl + `/field-permissions/${profileCode}`,
      this._permissions()
    );
  }

  updateFromForm(formFields: any[]) {
    const permissions = this.permissions();
    if (!permissions) return;

    permissions.fields = formFields.map(f => ({
      fieldCode: f.fieldCode,
      visible: f.visible,
      editable: f.editable,
      isRequired: f.isRequired
    }));
  }


  addField(fieldCode: string) {
    const current = this._permissions();
    if (!current) return;

    if (current.fields.some(f => f.fieldCode === fieldCode)) return;

    current.fields.push({
      fieldCode,
      visible: false,
      editable: false,
      isRequired: false
    });

    this._permissions.set({ ...current });
  }

  removeField(fieldCode: string) {
    const current = this._permissions();
    if (!current) return;

    current.fields = current.fields.filter(f => f.fieldCode !== fieldCode);
    this._permissions.set({ ...current });
  }


  loadAppFields() {
    this.http
      .get<AppFieldsDto[]>(this.baseUrl + '/field-permissions')
      .subscribe(data => this._appFields.set(data));
  }

}
