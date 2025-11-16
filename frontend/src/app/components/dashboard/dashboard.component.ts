import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { ReviewItem } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    RouterLink
  ],
  template: `
    <div class="dashboard-container">
      <h1>Welcome to Japanese Learning</h1>

      <mat-card class="stats-card">
        <mat-card-header>
          <mat-card-title>Your Progress</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="stat-item">
            <h3>Reviews Due</h3>
            <p class="stat-number">{{ dueReviews }}</p>
          </div>
          <div class="stat-item">
            <h3>Items Learned</h3>
            <p class="stat-number">{{ itemsLearned }}</p>
          </div>
        </mat-card-content>
        <mat-card-actions>
          <a mat-raised-button color="primary" routerLink="/reviews">Start Reviews</a>
        </mat-card-actions>
      </mat-card>

      <div class="card-grid">
        <mat-card>
          <mat-card-header>
            <mat-icon mat-card-avatar>text_fields</mat-icon>
            <mat-card-title>Hiragana</mat-card-title>
            <mat-card-subtitle>Learn the basic Japanese syllabary</mat-card-subtitle>
          </mat-card-header>
          <mat-card-actions>
            <a mat-button color="primary" routerLink="/hiragana">Learn</a>
          </mat-card-actions>
        </mat-card>

        <mat-card>
          <mat-card-header>
            <mat-icon mat-card-avatar>text_fields</mat-icon>
            <mat-card-title>Katakana</mat-card-title>
            <mat-card-subtitle>Learn katakana for foreign words</mat-card-subtitle>
          </mat-card-header>
          <mat-card-actions>
            <a mat-button color="primary" routerLink="/katakana">Learn</a>
          </mat-card-actions>
        </mat-card>

        <mat-card>
          <mat-card-header>
            <mat-icon mat-card-avatar>category</mat-icon>
            <mat-card-title>Radicals</mat-card-title>
            <mat-card-subtitle>Building blocks of kanji</mat-card-subtitle>
          </mat-card-header>
          <mat-card-actions>
            <a mat-button color="primary" routerLink="/bushu">Learn</a>
          </mat-card-actions>
        </mat-card>

        <mat-card>
          <mat-card-header>
            <mat-icon mat-card-avatar>translate</mat-icon>
            <mat-card-title>Kanji</mat-card-title>
            <mat-card-subtitle>Chinese characters</mat-card-subtitle>
          </mat-card-header>
          <mat-card-actions>
            <a mat-button color="primary" routerLink="/kanji">Learn</a>
          </mat-card-actions>
        </mat-card>

        <mat-card>
          <mat-card-header>
            <mat-icon mat-card-avatar>library_books</mat-icon>
            <mat-card-title>Vocabulary</mat-card-title>
            <mat-card-subtitle>Expand your word knowledge</mat-card-subtitle>
          </mat-card-header>
          <mat-card-actions>
            <a mat-button color="primary" routerLink="/vocabulary">Learn</a>
          </mat-card-actions>
        </mat-card>

        <mat-card>
          <mat-card-header>
            <mat-icon mat-card-avatar>menu_book</mat-icon>
            <mat-card-title>Grammar</mat-card-title>
            <mat-card-subtitle>Reference and study grammar</mat-card-subtitle>
          </mat-card-header>
          <mat-card-actions>
            <a mat-button color="primary" routerLink="/grammar">Study</a>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .stats-card {
      margin-bottom: 30px;
    }

    .stat-item {
      display: inline-block;
      margin: 15px 30px;
      text-align: center;
    }

    .stat-number {
      font-size: 2.5rem;
      font-weight: bold;
      color: #3f51b5;
      margin: 0;
    }

    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    mat-icon[mat-card-avatar] {
      font-size: 40px;
      height: 40px;
      width: 40px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  private apiService = inject(ApiService);

  dueReviews = 0;
  itemsLearned = 0;

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.apiService.getDueReviews().subscribe(reviews => {
      this.dueReviews = reviews.length;
    });

    this.apiService.getProgress().subscribe(items => {
      this.itemsLearned = items.length;
    });
  }
}
