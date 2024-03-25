import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';

@Injectable()
export class HttpClientInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    // Modify the request to ignore SSL certificate errors
    const secureReq = req.clone({ url: req.url.replace('https:', 'http:') });
    return next.handle(secureReq);
  }
}