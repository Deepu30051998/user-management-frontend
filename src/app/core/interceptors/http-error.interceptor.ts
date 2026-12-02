import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

/** Logs HTTP error responses globally and forwards them to callers. */
export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      console.error('HTTP request failed:', err.status, err.message, err);
      return throwError(() => err);
    })
  );
};
