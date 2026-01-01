import { Routes } from "@angular/router";
import { Login } from "./components/login/login";
import { Home } from "./components/home/home";
import { RegisterEmployee } from "./components/register-employee/register-employee";
import { Register } from "./components/register/register";
import { authGuard } from "./guards/auth-guard";
import { EmployeeList } from "./components/employee-list/employee-list";
import { FieldPermissionsAdmin } from "./components/field-permissions-admin/field-permissions-admin";
//import { FieldReactPermissionsAdmin } from "./components/field-react-permissions-admin/field-react-permissions-admin";





export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'uzytkownicy', component: RegisterEmployee, canActivate: [authGuard] },
    { path: 'fieldpermissions', component: FieldPermissionsAdmin },
    //{ path: 'reactfieldpermissions', component: FieldReactPermissionsAdmin },
    { path: 'uzytkownicyList', component: EmployeeList },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    // { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
