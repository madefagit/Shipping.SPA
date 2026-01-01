import { Component, computed, inject, OnInit } from '@angular/core';

import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ProfileFieldPermissionService } from '../../_services/profile-field-permission.service';
import { SelectModule } from 'primeng/select';
import { MessageNGService } from '../../_services/messageNG.service';

@Component({
  selector: 'app-field-permissions-admin',
  standalone: true,
  imports: [
    ReactiveFormsModule,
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
  private fb = inject(FormBuilder);
  private msgService = inject(MessageNGService);


  profileCode = 'Admin';
  saving = false;

  appFields = this.service.appFields;

  /** ===== FORM ===== */
  form = this.fb.group({
    newFieldCode: [null],
    fields: this.fb.array<FormGroup>([])
  });

  /** ===== COMPUTED ===== */
  permissions = computed(() =>
    this.service.permissions()?.fields ?? []
  );

  get fields(): FormArray {
    return this.form.get('fields') as FormArray;
  }

  ngOnInit() {
    this.service.load(this.profileCode);
    this.service.loadAppFields();

    this.syncFormWithPermissions();
  }

  /** ===== SYNC ===== */
  private syncFormWithPermissions() {
    this.fields.clear();

    this.permissions().forEach(field => {
      this.fields.push(this.createFieldGroup(field));
    });
  }

  private createFieldGroup(field: any): FormGroup {
    const group = this.fb.group({
      fieldCode: [field.fieldCode],
      visible: [field.visible],
      editable: [{ value: field.editable, disabled: !field.visible }],
      isRequired: [{ value: field.isRequired, disabled: !field.visible || !field.editable }]
    });

    group.get('visible')!.valueChanges.subscribe(visible => {
      if (!visible) {
        group.get('editable')!.setValue(false);
        group.get('editable')!.disable();
        group.get('isRequired')!.setValue(false);
        group.get('isRequired')!.disable();
      } else {
        group.get('editable')!.enable();
      }
    });

    group.get('editable')!.valueChanges.subscribe(editable => {
      if (!editable) {
        group.get('isRequired')!.setValue(false);
        group.get('isRequired')!.disable();
      } else {
        group.get('isRequired')!.enable();
      }
    });

    return group;
  }

  /** ===== ACTIONS ===== */
  addField() {
    const code = this.form.get('newFieldCode')!.value;
    if (!code) return;

    this.service.addField(code);
    this.form.get('newFieldCode')!.setValue(null);

    this.syncFormWithPermissions();
  }

  removeField(index: number) {
    const fieldCode = this.fields.at(index).get('fieldCode')!.value;
    this.service.removeField(fieldCode);
    this.fields.removeAt(index);
  }

  save() {
    this.saving = true;
    const payload = this.fields.getRawValue();
    this.service.updateFromForm(payload); // <- zakładam metodę mapującą
    this.service.save(this.profileCode)?.subscribe({
      next: (response => {
        this.msgService.success('Success', 'Zmiany zapisane');
        this.saving = false;
        //console.log(response);
      }),
      error: (err => {
        this.saving = false
        this.msgService.error('Error', 'Wystąpił błąd');
        //console.log(err);
      })
    });
  }

}
