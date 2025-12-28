import { inject, runInInjectionContext, Injector } from '@angular/core';
import { HttpErrorResponse, HttpRequest } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { MessageNGService } from '../_services/messageNG.service';
import { HttpInterceptorFn } from '@angular/common/http';

export const errorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: (req: HttpRequest<unknown>) => Observable<any>
) => {
  const router = inject(Router);
  const injector = inject(Injector);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Nieznany błąd';
      const appError = error.headers.get('Application-Error');
      if (appError) errorMessage = appError;
      else if (error.error && typeof error.error === 'string') errorMessage = error.error;
      else if (error.message) errorMessage = error.message;

      if (error.status === 401 || error.status === 403) {
        localStorage.removeItem('token');
        router.navigate(['/login']);
        errorMessage = 'Sesja wygasła. Zaloguj się ponownie.';
      }

      // Late injection w Angular 21
      runInInjectionContext(injector, () => {
        const msgService = injector.get(MessageNGService);
        msgService.error('Błąd', errorMessage);
      });

      return throwError(() => errorMessage);
    })
  );
};
