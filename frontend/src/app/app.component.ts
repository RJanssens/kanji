import { Component, inject, ViewChild, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, Router, NavigationEnd } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule, MatDrawer } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule
  ],
  template: `
    <mat-toolbar color="primary" *ngIf="!isLoginPage">
      <button mat-icon-button (click)="drawer.toggle()" *ngIf="isAuthenticated">
        <mat-icon>menu</mat-icon>
      </button>
      <span>Japanese Learning App</span>
      <span class="spacer"></span>
      <button mat-button *ngIf="isAuthenticated" (click)="logout()">
        <mat-icon>logout</mat-icon> Logout
      </button>
    </mat-toolbar>

    <mat-drawer-container class="container" [class.login-container]="isLoginPage" autosize>
      <mat-drawer #drawer mode="side" opened *ngIf="isAuthenticated && !isLoginPage">
        <mat-nav-list>
          <a mat-list-item routerLink="/dashboard" routerLinkActive="active">
            <mat-icon matListItemIcon>dashboard</mat-icon>
            <span matListItemTitle>Dashboard</span>
          </a>
          <a mat-list-item routerLink="/hiragana" routerLinkActive="active">
            <mat-icon matListItemIcon>text_fields</mat-icon>
            <span matListItemTitle>Hiragana</span>
          </a>
          <a mat-list-item routerLink="/katakana" routerLinkActive="active">
            <mat-icon matListItemIcon>text_fields</mat-icon>
            <span matListItemTitle>Katakana</span>
          </a>
          <a mat-list-item routerLink="/bushu" routerLinkActive="active">
            <mat-icon matListItemIcon>category</mat-icon>
            <span matListItemTitle>Radicals</span>
          </a>
          <a mat-list-item routerLink="/kanji" routerLinkActive="active">
            <mat-icon matListItemIcon>translate</mat-icon>
            <span matListItemTitle>Kanji</span>
          </a>
          <a mat-list-item routerLink="/vocabulary" routerLinkActive="active">
            <mat-icon matListItemIcon>library_books</mat-icon>
            <span matListItemTitle>Vocabulary</span>
          </a>
          <a mat-list-item routerLink="/grammar" routerLinkActive="active">
            <mat-icon matListItemIcon>menu_book</mat-icon>
            <span matListItemTitle>Grammar</span>
          </a>
          <a mat-list-item routerLink="/reviews" routerLinkActive="active">
            <mat-icon matListItemIcon>quiz</mat-icon>
            <span matListItemTitle>Reviews</span>
          </a>
          <a mat-list-item routerLink="/admin" routerLinkActive="active" *ngIf="isAdmin">
            <mat-icon matListItemIcon>admin_panel_settings</mat-icon>
            <span matListItemTitle>Admin</span>
          </a>
        </mat-nav-list>
      </mat-drawer>

      <div class="content" [class.login-content]="isLoginPage">
        <router-outlet></router-outlet>
      </div>
    </mat-drawer-container>
  `,
  styles: [`
    .container {
      height: calc(100vh - 64px);
    }
    .container.login-container {
      height: 100vh;
      background: transparent;
    }
    .content {
      padding: 20px;
    }
    .content.login-content {
      padding: 0;
    }
    mat-drawer {
      width: 250px;
    }
  `]
})
export class AppComponent implements OnInit {
  @ViewChild('drawer') drawer!: MatDrawer;
  authService = inject(AuthService);
  router = inject(Router);
  isAuthenticated = false;
  isAdmin = false;
  isLoginPage = false;

  async ngOnInit() {
    this.isAuthenticated = await this.authService.isAuthenticated();
    this.isAdmin = this.authService.isAdmin();

    // Track current route to hide chrome on login page
    this.isLoginPage = this.router.url === '/login' || this.router.url === '/';
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.isLoginPage = event.url === '/login' || event.url === '/';
      // Update auth state on navigation
      this.updateAuthState();
    });
  }

  async updateAuthState() {
    this.isAuthenticated = await this.authService.isAuthenticated();
    this.isAdmin = this.authService.isAdmin();
  }

  async logout() {
    await this.authService.logout();
    this.isAuthenticated = false;
    this.isAdmin = false;
  }
}
