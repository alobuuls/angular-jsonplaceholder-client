import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthInterceptor } from '../interceptor/auth.interceptor';
import { GeneralHeadersInterceptor } from '../interceptor/general-headers.interceptor';

@NgModule({
  imports: [
    HttpClientModule,
    RouterModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      multi: true,
      useClass: AuthInterceptor
    },
    {
      provide: HTTP_INTERCEPTORS,
      multi: true,
      useClass: GeneralHeadersInterceptor
    }
  ]
})
export class CoreModule {}
