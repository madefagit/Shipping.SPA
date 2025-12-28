import { Component, NgModule, OnInit, signal } from '@angular/core';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { provideRouter, RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { PrimeNG } from 'primeng/config';
import { ButtonModule } from 'primeng/button';

import { AuthService } from './_services/auth.service';
import { AlertifyService } from './_services/alertify.service';
import { MessageNGService } from './_services/messageNG.service';

import { Nav } from './components/nav/nav';
import { UserService } from './_services/user.service';




@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [
    Nav,
    //FormsModule,
    RouterOutlet,
    ButtonModule,

  ],
  providers: [
    AuthService,
    UserService,
    HttpClient,
    AlertifyService,
    MessageNGService,
  ],
})




export class App implements OnInit {
  //protected readonly title = signal('shipping.SPA');

  jwtHelper = new JwtHelperService();

  constructor(
    private authService: AuthService,
    private primeng: PrimeNG,
    private msgService: MessageNGService
  ) { }

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.authService.dekodedToken = this.jwtHelper.decodeToken(token);
    }

    this.primeng.ripple.set(true);

  }

}
