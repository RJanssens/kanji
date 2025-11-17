import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Kanji } from '../../models/models';
import { PronunciationButtonComponent } from '../pronunciation-button/pronunciation-button.component';

@Component({
  selector: 'app-kanji',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatSlideToggleModule,
    FormsModule,
    PronunciationButtonComponent
  ],
  template: `
    <div class="kanji-container">
      <h1>Kanji (漢字)</h1>

      <div class="controls">
        <mat-slide-toggle [(ngModel)]="showFurigana">
          Show Furigana (Hiragana)
        </mat-slide-toggle>
      </div>

      <div class="kanji-grid">
        <mat-card *ngFor="let k of kanji" class="kanji-card">
          <mat-card-content (click)="startReview(k)" class="kanji-card-content">
            <div class="kanji-char japanese-text">{{ k.character }}</div>
            <div class="meaning">{{ k.meaning }}</div>
            <div class="readings" *ngIf="showFurigana">
              <div *ngIf="k.onReading">音: {{ k.onReading }}</div>
              <div *ngIf="k.kunReading">訓: {{ k.kunReading }}</div>
            </div>
            <div class="meta">
              <mat-chip *ngIf="k.jlpt">JLPT N{{ k.jlpt }}</mat-chip>
              <mat-chip *ngIf="k.grade">Grade {{ k.grade }}</mat-chip>
              <mat-chip *ngIf="k.strokeCount">{{ k.strokeCount }} strokes</mat-chip>
            </div>
          </mat-card-content>
          <div class="pronunciation-controls" (click)="$event.stopPropagation()">
            <app-pronunciation-button [text]="k.character"></app-pronunciation-button>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .kanji-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .controls {
      margin-bottom: 20px;
    }

    .kanji-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 20px;
    }

    .kanji-card {
      transition: all 0.3s;
      display: flex;
      flex-direction: column;
    }

    .kanji-card-content {
      cursor: pointer;
      flex: 1;
    }

    .kanji-card-content:hover {
      background-color: #f5f5f5;
    }

    .kanji-card:hover {
      transform: scale(1.05);
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    }

    .pronunciation-controls {
      display: flex;
      justify-content: center;
      padding: 8px;
      border-top: 1px solid #e0e0e0;
    }

    .kanji-char {
      font-size: 4rem;
      text-align: center;
      margin-bottom: 15px;
    }

    .meaning {
      font-size: 1.2rem;
      text-align: center;
      color: #333;
      margin-bottom: 10px;
    }

    .readings {
      font-size: 0.9rem;
      color: #666;
      text-align: center;
      margin: 10px 0;
    }

    .meta {
      display: flex;
      justify-content: center;
      gap: 5px;
      flex-wrap: wrap;
      margin-top: 10px;
    }
  `]
})
export class KanjiComponent implements OnInit {
  private apiService = inject(ApiService);
  kanji: Kanji[] = [];
  showFurigana = false;

  ngOnInit() {
    this.loadKanji();
  }

  loadKanji() {
    this.apiService.getKanji().subscribe(data => {
      this.kanji = data;
    });
  }

  startReview(k: Kanji) {
    this.apiService.startReview('KANJI', k.id).subscribe();
  }
}
