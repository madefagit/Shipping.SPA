import { Component, computed, inject, OnInit } from '@angular/core';

import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProfileFieldPermissionService } from '../../_services/profile-field-permission.service';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-field-permissions-admin',
  standalone: true,
  imports: [
    //ReactiveFormsModule,
    FormsModule,
    ButtonModule,
    SelectModule,
    CheckboxModule,
    TableModule,
    CardModule,
  ],
  templateUrl: './field-permissions-admin.html',
  styleUrls: ['./field-permissions-admin.css']
})
export class FieldPermissionsAdmin implements OnInit {

 private service = inject(ProfileFieldPermissionService);

  profileCode = 'Admin';

  appFields = this.service.appFields;

  permissions = computed(() =>
    this.service.permissions()?.fields ?? []
  );

  fieldOptions = [
    { label: 'Status', value: 'status' },
    { label: 'Email', value: 'email' },
    { label: 'Phone', value: 'phone' }
  ];


  // appFields = [
  //   { code: 'status', label: 'Status' },
  //   { code: 'pole_test_1', label: 'Pole_test_1' },
  //   { code: 'pole_test_2', label: 'Pole_test_2' },
  //   { code: 'priority', label: 'Priority' }
  // ];

  newFieldCode: string | null = null;

  saving = false;

  //constructor(public service: ProfileFieldPermissionService) { }

  ngOnInit() {
    this.service.load(this.profileCode);
    this.service.loadAppFields();
  }



  save() {
    this.saving = true;
    //console.log('Początek zapisu: ' + new Date().toISOString());
    this.service.save(this.profileCode)?.subscribe({
      next: () => this.saving = false,
      error: () => this.saving = false
    });
    //console.log('Koniec zapisu: ' + new Date().toISOString())
  }

  addField(code: string | null) {
    if (!code) return;
    this.service.addField(code);
    this.newFieldCode = null;
  }

  removeField(code: string) {
    this.service.removeField(code);
  }

  trackByFieldCode(index: number, item: any) {
    return item.fieldCode;
  }

  onVisibleChange(field: any) {
    // Jeśli widoczne = false, ustaw resztę na null
    if (!field.visible) {
      field.editable = false;
      field.isRequired = false;
    }
  }

  onEditableChange(field: any) {
    if (!field.editable) {
      field.isRequired = false;
    }
  }

  onRequiredChange(field: any) {
    // nic nie trzeba zmieniać, tylko dla kompletności
  }


}