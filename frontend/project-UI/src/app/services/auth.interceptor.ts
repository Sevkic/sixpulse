import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';
import { AuthService } from './auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler) {
    // Dobijamo token iz AuthService-a
    const authToken = this.authService.getAuthToken();

    // Ako imamo token, dodajemo ga u zaglavlje HTTP zahteva
    if (authToken) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${authToken}`
        }
      });
    }

    // Nastavljamo lanac interceptora
    return next.handle(request);
  }
}
