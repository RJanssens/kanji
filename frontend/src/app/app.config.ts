import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { AuthConfig, OAuthModule, provideOAuthClient } from 'angular-oauth2-oidc';
import { authInterceptor } from './interceptors/auth.interceptor';

export const authConfig: AuthConfig = {
  issuer: 'http://localhost:8080/realms/kanji-realm',
  redirectUri: window.location.origin + '/dashboard',
  clientId: 'kanji-app',
  responseType: 'code',
  scope: 'openid profile email',
  showDebugInformation: true,
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideOAuthClient(),
    importProvidersFrom(OAuthModule.forRoot())
  ]
};
