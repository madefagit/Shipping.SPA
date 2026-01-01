import { Component, OnInit, ChangeDetectionStrategy, signal, inject, effect } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../../_services/auth.service';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { MessageNGService } from '../../_services/messageNG.service';




@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [
    MenubarModule,
    ToastModule,
    RouterOutlet,
  ],
  providers: [
    MessageService,
    MessageNGService,
  ],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})



export class Nav {

  model: any = {};
  items: MenuItem[] | undefined;
  kontoItems: MenuItem[] = [];
  kontoProfile: MenuItem[] = [];

  // menu = [
  //   { value: 'Administracja' },
  //   { value: 'Użytkownicy' },
  //   { value: 'Zestawienia' },
  //   { value: 'Konto' },
  // ]

  constructor(
    private router: Router,
    public authService: AuthService,
    private msgService: MessageNGService
    //private configState: ConfigStateService,
  ) {
    effect(() => {
      this.buildProfile(this.authService.loggedInSignal());
      this.buildKontoMenu(this.authService.loggedInSignal());
    });
  }



  ngOnInit() {
    this.buildMenu();
  }


  private buildMenu() {
    this.items = [
      {
        label: 'Strona główna',
        icon: 'pi pi-home',
        command: () => this.router.navigate(['/home'])
      },
      {
        label: 'Użytkownicy',
        icon: 'pi pi-users',
        //item: this.authService.loggedInSignal(),
        command: () => this.router.navigate(['/uzytkownicyList'])
      },
      {
        label: 'Test',
        icon: 'pi pi-users',
        //item: this.authService.loggedInSignal(),
        command: () => this.router.navigate(['/reactfieldpermissions'])
      }
    ];
  }



  private buildProfile(isLogged: boolean) {
    this.kontoProfile = [
      {
        label: 'Profile',
        icon: 'pi pi-user',
        items: isLogged
          ? [
            {
              label: 'Administrator',
              icon: 'pi pi-user-edit',
              //command: () => this.router.navigate(['/uzytkownicy'])
            },
            {
              label: 'Manager',
              icon: 'pi pi-user-edit',
              //command: () => this.logoutNav()
            },
            {
              label: 'Uzytkownik',
              icon: 'pi pi-user-edit',
              //command: () => this.logoutNav()
            }
          ]: [
            
          ]
          
      }
    ];
  }




  private buildKontoMenu(isLogged: boolean) {
    this.kontoItems = [
      {
        label: 'Konto',
        icon: 'pi pi-user',
        items: isLogged
          ? [
            {
              label: 'Edycja uprawnień',
              icon: 'pi pi-user-edit',
              command: () => this.router.navigate(['/fieldpermissions'])
            },
            {
              label: 'Edycja konta',
              icon: 'pi pi-user-edit',
              command: () => this.router.navigate(['/uzytkownicy'])
            },
            {
              label: 'Wyloguj',
              icon: 'pi pi-sign-out',
              command: () => this.logoutNav()
            }
          ]
          : [
            {
              label: 'Logowanie',
              icon: 'pi pi-sign-in',
              command: () => this.router.navigate(['/login'])
            },
            {
              label: 'Rejestracja',
              icon: 'pi pi-user-plus',
              command: () => this.router.navigate(['/register'])
            }
          ]
      }
    ];
  }



  logoutNav() {
    //localStorage.removeItem('token');
    this.authService.logout();
    this.msgService.info('Info', 'Zostałeś wylogowany');
  }


  // loggedIn() {
  //   return this.authService.loggedIn();
  // }

  //   logout() {
  //     localStorage.removeItem('token');
  //     localStorage.removeItem('user');
  //     localStorage.clear;
  //     this.authService.decodedToken = null;
  //     this.authService.currentUser = null;
  //     this.alertify.message('zostałeś wylogowany');
  //     this.router.navigate(['/home']);
  //     this.model = "";
  //   }



}
