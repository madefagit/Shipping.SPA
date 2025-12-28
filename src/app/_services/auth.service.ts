import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { map } from 'rxjs/operators';
import { JwtHelperService } from "@auth0/angular-jwt";
import { User } from '../_models/user';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';


const httpOptions = {
  headers: new HttpHeaders({
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  })
};


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  baseUrl = environment.apiUrl + '/Auth';
  jwtHelper = new JwtHelperService();
  dekodedToken: any;

  private _loggedIn = signal<boolean>(this.hasToken());
  loggedInSignal = this._loggedIn.asReadonly();

  constructor(private http: HttpClient) { }


  login(model: User) {
    return this.http.post(this.baseUrl + '/login', model)
      .pipe(map((response: any) => {
        const user = response;
        if (user) {
          localStorage.setItem('token', user.token);
          this.dekodedToken = this.jwtHelper.decodeToken(user.token);
          this._loggedIn.set(true);
          //console.log(this.dekodedToken);
        }
      }));
  }

  register(model: any) {
    return this.http.post(this.baseUrl + '/register', model);
  }

  registerUser(model: User) {
    return this.http.post(this.baseUrl + '/register', model);
  }

  loggedIn() {
    // const token = localStorage.getItem('token');
    // return !this.jwtHelper.isTokenExpired(token);
    return this._loggedIn();
  }

  logout() {
    localStorage.removeItem('token');
    this._loggedIn.set(false);
    //this.alertify.message('Zostałeś wylogowany');

  }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }


}
