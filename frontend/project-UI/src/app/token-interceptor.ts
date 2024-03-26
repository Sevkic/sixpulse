import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class EnvironmentProviders implements HttpInterceptor {
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (req.url.startsWith('https://localhost:7276/api')) {
      // Clone the request and add an authorization header (example)
      const modifiedReq = req.clone({
        setHeaders: {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1laWQiOiIxIiwidW5pcXVlX25hbWUiOiJqb2huZG9lIiwibmJmIjoxNzExNDczMDMzLCJleHAiOjE3MTE0NzY2MzMsImlhdCI6MTcxMTQ3MzAzMywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MDAwIiwiYXVkIjoiaHR0cDovL2xvY2FsaG9zdDo1MDAwIn0.GKrpuhkDzEPDXpZ_1pxUGNhStcdxj1n5EsHPQAzXxV0`
        }
      });

      // Pass the modified request to the next handler
      return next.handle(modifiedReq);
    }

    // If not going to your API, proceed with the original request
    return next.handle(req);
  }
}
