import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { Router, RouterLink } from "@angular/router";
import { passwordMismatchValidator } from '../../shared/password-mismatch.directive';
import { AuthService } from '../../_services/auth.service';
import { User } from '../../_models/user';
import { MessageNGService } from '../../_services/messageNG.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    CardModule,
    InputTextModule,
    PasswordModule,
    RouterLink
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  //private authService = inject(AuthService);


  constructor(
    public authService: AuthService,
    private msgService: MessageNGService,
    private router: Router,
  ) { }



  registerForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.pattern(/[a-z0-9\._%\+\-]+@[a-z0-9\.\-]+\.[a-z]{2,}$/)]),
    password: new FormControl('', [Validators.required]),
    confirmPassword: new FormControl('', [Validators.required])
  }, {
    validators: passwordMismatchValidator
  });

  onRegister() {
    const user = { ...this.registerForm.value };
    delete user.confirmPassword;

    this.authService.registerUser(user as User).subscribe(
      {
        next: (response => {
          this.msgService.success('Success', 'Zarejestrowałeś się do aplikacji');
          this.router.navigate(['login']);
          console.log(response);
        }),
        error: (err => {
          this.msgService.error('Error', 'Wystąpił błąd');
          console.log(err);
        })
      }
    );
  };

  get username() {
    return this.registerForm.controls['username'];
  };

  get email() {
    return this.registerForm.controls['email'];
  };

  get password() {
    return this.registerForm.controls['password'];
  };

  get confirmPassword() {
    return this.registerForm.controls['confirmPassword'];
  };

}
