import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpHandler, HttpRequest, HttpEvent} from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!req.url.includes(environment.apiJsonEndpointBaseUrl)) {
      return next.handle(req);
    }

    const cloneReq = req.clone({
      setHeaders: {
        Authorization: 'Bearer 23412h4kj23h4jk'
      }
    });

    return next.handle(cloneReq);
  }

}
