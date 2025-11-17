import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule],
  template: `
    <div class="login-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Japanese Learning App</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <p>Welcome! Please log in to continue.</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="login()">
            Login with Keycloak
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: url('/assets/background.jpg') no-repeat center center fixed;
      background-size: cover;
    }

    mat-card {
      max-width: 400px;
      text-align: center;
    }

    mat-card-content {
      padding: 20px;
    }

    mat-card-actions {
      padding: 20px;
      justify-content: center;
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);

  async login() {
    await this.authService.login();
  }
}
