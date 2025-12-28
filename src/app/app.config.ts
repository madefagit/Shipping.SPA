import { ApplicationConfig, provideBrowserGlobalErrorListeners, importProvidersFrom, provideAppInitializer, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { JwtModule } from '@auth0/angular-jwt';
import { errorInterceptor } from './_interceptors/error.interceptor';
import { authInterceptor } from './_interceptors/auth.interceptor';
import { MessageService } from 'primeng/api';
import { DictionaryService } from './_services/Dictionary.service';


export function tokenGetter() {
  return localStorage.getItem('token');
}

export function initDictionaries(dictService: DictionaryService) {
  return () => dictService.load();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor, errorInterceptor])
    ),
    importProvidersFrom(
      JwtModule.forRoot({
        config: {
          tokenGetter,
          allowedDomains: ['localhost:5203'],
          disallowedRoutes: ['localhost:5203/api/Auth']
        }
      })
    ),
    { provide: MessageService, useClass: MessageService }, // <-- konieczne
    provideAppInitializer(() => {
      const dictService = inject(DictionaryService);
      return dictService.load(); // może zwrócić Promise
    }),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          prefix: 'p',
          //darkModeSelector: 'system',
          darkModeSelector: 'false',
          cssLayer: false
        }
      }
    })
  ]
};
