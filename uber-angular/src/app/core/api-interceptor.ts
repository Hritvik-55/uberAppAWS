import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { catchError, map, throwError } from 'rxjs';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    map(event => {
      if (event instanceof HttpResponse && isWrapped(event.body)) {
        return event.clone({ body: event.body.data });
      }
      return event;
    }),

    catchError((err: HttpErrorResponse) => throwError(() => new HttpError(err.error?.apiError?.message ?? 'Something went wrong', err.status)))
  )
};
function isWrapped(body: unknown): body is { data: unknown } {
  return typeof body === 'object' && body != null && 'data' in body;
}

export class HttpError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

