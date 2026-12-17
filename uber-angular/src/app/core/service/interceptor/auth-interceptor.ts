import { HttpContextToken, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../auth';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';

const PUBLIC = ['/api/auth/login', '/api/auth/signUp', '/api/auth/refresh'];

export const RETRIED = new HttpContextToken<boolean>(() => false);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  const router = inject(Router);
  const token = auth.token();
  if (!token || PUBLIC.includes(req.url)) {
    return next(req);
  }
  return next(req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  })).pipe(
    catchError((err) => {
      if (!(err instanceof HttpErrorResponse) || err.status !== 401 || req.context.get(RETRIED)) {
        return throwError(() => err);
      }

      return auth.refresh().pipe(
        catchError((refreshErr) => {
          auth.logout();
          router.navigate(['/login']);
          return throwError(() => refreshErr);
        }),
        switchMap((newToken) => next(req.clone({
          setHeaders: { Authorization: `Bearer ${newToken}` },
          context: req.context.set(RETRIED, true),
        }))),

      )
    })
  )
};
