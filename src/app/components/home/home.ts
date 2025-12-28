import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { RegisterEmployee } from '../register-employee/register-employee';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RegisterEmployee,
    RouterOutlet
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})


export class Home {

  registerMode = false;

  registerToggle() {
    this.registerMode = true;
  }

  cancelRegisterMode(registerMode: boolean) {
    this.registerMode = registerMode;
  }

}
