import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ApiService } from '../../services/api.service';
import { ReviewItem } from '../../models/models';
import { PronunciationButtonComponent } from '../pronunciation-button/pronunciation-button.component';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    PronunciationButtonComponent
  ],
  template: `
    <div class="reviews-container">
      <h1>Reviews</h1>

      <mat-card class="progress-card" *ngIf="!reviewInProgress">
        <mat-card-header>
          <mat-card-title>Review Queue</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="review-stats">
            <div class="stat">
              <h2>{{ dueReviews.length }}</h2>
              <p>Reviews Due</p>
            </div>
            <div class="stat">
              <h2>{{ completedToday }}</h2>
              <p>Completed Today</p>
            </div>
          </div>
        </mat-card-content>
        <mat-card-actions *ngIf="dueReviews.length > 0">
          <button mat-raised-button color="primary" (click)="startReviews()">
            Start Reviews
          </button>
        </mat-card-actions>
      </mat-card>

      <mat-card *ngIf="reviewInProgress && currentReview">
        <mat-card-header>
          <mat-card-title>Review {{ currentIndex + 1 }} of {{ dueReviews.length }}</mat-card-title>
          <mat-progress-bar mode="determinate" [value]="progress"></mat-progress-bar>
        </mat-card-header>
        <mat-card-content>
          <div class="review-item">
            <div class="item-type">{{ currentReview.itemType }}</div>
            <div class="japanese-text" style="font-size: 4rem; text-align: center; margin: 40px 0;">
              <!-- Item content would be loaded here based on itemType and itemId -->
              Review Item
            </div>
            <div class="pronunciation-controls">
              <!-- Pronunciation button - pass the actual Japanese text when item is loaded -->
              <!-- Example: <app-pronunciation-button [text]="itemText"></app-pronunciation-button> -->
              <app-pronunciation-button [text]="'Review Item'"></app-pronunciation-button>
            </div>
          </div>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="warn" (click)="submitAnswer(false)">
            <mat-icon>close</mat-icon> Incorrect
          </button>
          <button mat-raised-button color="primary" (click)="submitAnswer(true)">
            <mat-icon>check</mat-icon> Correct
          </button>
        </mat-card-actions>
      </mat-card>

      <mat-card class="completion-card" *ngIf="reviewsCompleted">
        <mat-card-header>
          <mat-card-title>Reviews Complete!</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="completion-stats">
            <mat-icon class="success-icon">check_circle</mat-icon>
            <h2>Great job!</h2>
            <p>You completed {{ dueReviews.length }} reviews</p>
            <p>Accuracy: {{ accuracy }}%</p>
          </div>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" routerLink="/dashboard">
            Return to Dashboard
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .reviews-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .progress-card, .completion-card {
      margin: 20px 0;
    }

    .review-stats, .completion-stats {
      display: flex;
      justify-content: space-around;
      padding: 20px;
      text-align: center;
    }

    .stat h2 {
      font-size: 3rem;
      color: #3f51b5;
      margin: 0;
    }

    .stat p {
      color: #666;
      margin-top: 10px;
    }

    .review-item {
      min-height: 300px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }

    .item-type {
      font-size: 0.9rem;
      color: #999;
      text-transform: uppercase;
      margin-bottom: 20px;
    }

    .pronunciation-controls {
      display: flex;
      justify-content: center;
      margin-top: 20px;
    }

    mat-card-actions {
      display: flex;
      justify-content: center;
      gap: 20px;
      padding: 20px;
    }

    .success-icon {
      font-size: 80px;
      height: 80px;
      width: 80px;
      color: #4caf50;
    }

    .completion-stats {
      flex-direction: column;
      align-items: center;
    }

    .completion-stats h2 {
      color: #3f51b5;
      margin: 20px 0 10px;
    }
  `]
})
export class ReviewsComponent implements OnInit {
  private apiService = inject(ApiService);

  dueReviews: ReviewItem[] = [];
  currentReview: ReviewItem | null = null;
  currentIndex = 0;
  reviewInProgress = false;
  reviewsCompleted = false;
  completedToday = 0;
  correctAnswers = 0;
  totalAnswers = 0;

  get progress(): number {
    return this.dueReviews.length > 0 ? (this.currentIndex / this.dueReviews.length) * 100 : 0;
  }

  get accuracy(): number {
    return this.totalAnswers > 0 ? Math.round((this.correctAnswers / this.totalAnswers) * 100) : 0;
  }

  ngOnInit() {
    this.loadDueReviews();
  }

  loadDueReviews() {
    this.apiService.getDueReviews().subscribe(reviews => {
      this.dueReviews = reviews;
    });
  }

  startReviews() {
    if (this.dueReviews.length > 0) {
      this.reviewInProgress = true;
      this.currentIndex = 0;
      this.currentReview = this.dueReviews[0];
    }
  }

  submitAnswer(correct: boolean) {
    if (!this.currentReview) return;

    this.totalAnswers++;
    if (correct) this.correctAnswers++;

    this.apiService.submitReview({
      reviewItemId: this.currentReview.id,
      correct: correct
    }).subscribe(() => {
      this.currentIndex++;
      if (this.currentIndex < this.dueReviews.length) {
        this.currentReview = this.dueReviews[this.currentIndex];
      } else {
        this.reviewInProgress = false;
        this.reviewsCompleted = true;
      }
    });
  }
}
