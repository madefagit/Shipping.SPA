import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../_services/auth.service';
import { AlertifyService } from '../../_services/alertify.service';
import { RouterOutlet } from "@angular/router";
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabel } from 'primeng/floatlabel';
import { passwordMismatchValidator } from '../../shared/password-mismatch.directive';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TabsModule } from 'primeng/tabs';
import { InputMaskModule } from 'primeng/inputmask';
import { DatePickerModule } from 'primeng/datepicker';
import { DropdownOption } from '../../_models/DropdownOption';
import { DictionaryService } from '../../_services/Dictionary.service';
import { SelectModule } from 'primeng/select';
import { FieldsetModule } from 'primeng/fieldset';


@Component({
  selector: 'app-register-employee',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    FloatLabel,
    CardModule,
    ButtonModule,
    TabsModule,
    InputMaskModule,
    DatePickerModule,
    SelectModule,
    FieldsetModule,
    //RouterOutlet,

  ],
  templateUrl: './register-employee.html',
  styleUrls: ['./register-employee.css'],
})
export class RegisterEmployee {

  @Output() cancelRegister = new EventEmitter();

  //@Input({ required: true }) tasks: Task[] = [];

  durationInSeconds = 5;


  model: any = {};
  private dictService = inject(DictionaryService);
  // opcje select dla statusu
  employeeStatusOptions: DropdownOption[] = [];
  permissionTypeOptions: DropdownOption[] = [];
  departmentOptions: DropdownOption[] = [];

  // departments = [
  //   { label: 'Administracja', value: 'Administracja' },
  //   { label: 'Transport', value: 'Transport' },
  //   { label: 'Księgowość', value: 'Księgowość' },
  //   { label: 'IT', value: 'IT' }
  // ];

  // statuses = [
  //   { label: 'Aktywny', value: 1 },
  //   { label: 'Zawieszony', value: 2 },
  //   { label: 'Zwolniony', value: 3 }
  // ];

  // permissions = [
  //   { id: 1, description: "Dostęp do panelu administracyjnego", isGranted: true },
  //   { id: 2, description: "Podgląd danych finansowych", isGranted: false },
  //   { id: 3, description: "Edycja danych pracowników", isGranted: false }
  // ];

  constructor(private authService: AuthService, private alertify: AlertifyService) { }

  registerForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
    phoneNumber: new FormControl('', [Validators.required, Validators.pattern(/^\d{3}-\d{3}-\d{3}$/)]),
    address: new FormControl('', [Validators.required]),
    city: new FormControl('', [Validators.required]),
    postalCode: new FormControl('', [Validators.required, Validators.pattern(/^\d{2}-\d{3}$/)]),
    //dateOfBirth_1: new FormControl('', [Validators.required, Validators.pattern(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/)]),
    dateOfBirth: new FormControl('', [Validators.required]),
    position: new FormControl('', [Validators.required]),
    department: new FormControl('', [Validators.required]),
    employeeStatus: new FormControl('', [Validators.required]),
    permissionType: new FormControl('', [Validators.required]),
    email: new FormControl({ value: '', disabled: true })
    // email_tmp: new FormControl('', [Validators.required, Validators.pattern(/[a-z0-9\._%\+\-]+@[a-z0-9\.\-]+\.[a-z]{2,}$/)]),
    // password: new FormControl('', [Validators.required]),
    // confirmPassword: new FormControl('', [Validators.required])
  }, {
    validators: passwordMismatchValidator
  });


  ngOnInit(): void {
    this.dictService.load().then(() => {
      this.employeeStatusOptions = this.dictService.getDropdownOptions('EmployeeStatus');
      this.permissionTypeOptions = this.dictService.getDropdownOptions('PermissionType');
      this.departmentOptions = this.dictService.getDropdownOptions('Department');
    });
  }




  register() {
    this.authService.register(this.model).subscribe({
      next: () => {
        this.alertify.success('Rejestracja udana');
      },
      error: () => {
        this.alertify.error('Wystapił błąd rejestracji');
      }
    });
  }

  cancel() {
    this.cancelRegister.emit(false);
  }

  test() {
    const user = { ...this.registerForm.value };
    //delete user.confirmPassword;
    //this.testowy = user.department;
    console.log('departament: ' + user);
  }

  get username() {
    return this.registerForm.controls['username'];
  };

  get firstName() {
    return this.registerForm.controls['firstName'];
  };
  get phoneNumber() {
    return this.registerForm.controls['phoneNumber'];
  };
  get postalCode() {
    return this.registerForm.controls['postalCode'];
  };
  get dateOfBirth() {
    return this.registerForm.controls['dateOfBirth'];
  };
  get department() {
    return this.registerForm.controls['department'];
  };
  get employeeStatus() {
    return this.registerForm.controls['employeeStatus'];
  };




}
