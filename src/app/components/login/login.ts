import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../_services/auth.service';
import { MessageNGService } from '../../_services/messageNG.service';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { PasswordModule } from 'primeng/password';
import { User } from '../../_models/user';
import { Nav } from '../nav/nav';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    InputTextModule,
    ButtonModule,
    CardModule,
    FloatLabelModule,
    PasswordModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  model: any = {};
  token: any;



  login = {
    email: '',
    password: '',
  };




  constructor(
    private router: Router,
    public authService: AuthService,
    private msgService: MessageNGService,
    //private fb: FormBuilder,
  ) { }



  loginForm = new FormGroup({
    //username: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  })




  onLogin() {
    console.log('Login:', this.login);
  };

  logowanie() {
    const { email, password } = this.login;

    this.model = {
      email: email,
      password: password
    };

    //console.log(this.model);

    this.authService.login(this.model).subscribe({
      next: () => {
        console.log(this.loggedIn());
        this.loggedIn();
        this.msgService.success('Success', 'Zalogowałeś się do aplikacji');
        this.router.navigate(['home']);
      },
      error: () => {
        this.msgService.error('Error', 'Błędne hasło lub użytkownik');
      }
    });
  }

  public loggedIn() {
    return this.authService.loggedIn();
  }

  edytowalnoscZalogowany() {
    //this.token = localStorage.getItem('token');

    return this.authService.loggedIn();
  }


  get email() {
    return this.loginForm.controls['email'];
  };

  get password() {
    return this.loginForm.controls['password'];
  };



}
