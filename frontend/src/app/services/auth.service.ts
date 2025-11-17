import { Injectable, inject } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { authConfig } from '../app.config';
import { filter } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private oauthService = inject(OAuthService);
  private configured = false;
  private configurePromise: Promise<void> | null = null;

  constructor() {
    // Don't configure immediately to avoid circular dependency
  }

  private configure(): Promise<void> {
    if (this.configured) return Promise.resolve();
    if (this.configurePromise) return this.configurePromise;

    this.configurePromise = (async () => {
      this.oauthService.configure(authConfig);

      // Handle the OAuth callback without triggering login
      await this.oauthService.loadDiscoveryDocumentAndTryLogin();

      this.configured = true;
    })();

    return this.configurePromise;
  }

  async login() {
    await this.configure();
    this.oauthService.initCodeFlow();
  }

  async logout() {
    await this.configure();
    this.oauthService.logOut();
  }

  async isAuthenticated(): Promise<boolean> {
    await this.configure();
    return this.oauthService.hasValidAccessToken();
  }

  getAccessToken(): string {
    return this.oauthService.getAccessToken();
  }

  getUserProfile(): any {
    return this.oauthService.getIdentityClaims();
  }

  hasRole(role: string): boolean {
    const claims: any = this.oauthService.getIdentityClaims();
    if (!claims) return false;

    const roles = claims['realm_access']?.['roles'] || [];
    return roles.includes(role);
  }

  isAdmin(): boolean {
    return this.hasRole('ADMIN');
  }
}
