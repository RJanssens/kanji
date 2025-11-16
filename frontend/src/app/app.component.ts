import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common';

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
    <mat-toolbar color="primary">
      <button mat-icon-button (click)="drawer.toggle()" *ngIf="authService.isAuthenticated()">
        <mat-icon>menu</mat-icon>
      </button>
      <span>Japanese Learning App</span>
      <span class="spacer"></span>
      <button mat-button *ngIf="authService.isAuthenticated()" (click)="authService.logout()">
        <mat-icon>logout</mat-icon> Logout
      </button>
    </mat-toolbar>

    <mat-drawer-container class="container" autosize>
      <mat-drawer #drawer mode="side" opened *ngIf="authService.isAuthenticated()">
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
          <a mat-list-item routerLink="/admin" routerLinkActive="active" *ngIf="authService.isAdmin()">
            <mat-icon matListItemIcon>admin_panel_settings</mat-icon>
            <span matListItemTitle>Admin</span>
          </a>
        </mat-nav-list>
      </mat-drawer>

      <div class="content">
        <router-outlet></router-outlet>
      </div>
    </mat-drawer-container>
  `,
  styles: [`
    .container {
      height: calc(100vh - 64px);
    }
    .content {
      padding: 20px;
    }
    mat-drawer {
      width: 250px;
    }
  `]
})
export class AppComponent {
  authService = inject(AuthService);
}
