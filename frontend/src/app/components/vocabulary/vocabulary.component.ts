import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Vocabulary } from '../../models/models';
import { PronunciationButtonComponent } from '../pronunciation-button/pronunciation-button.component';

@Component({
  selector: 'app-vocabulary',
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
    <div class="vocabulary-container">
      <h1>Vocabulary (語彙)</h1>

      <div class="controls">
        <mat-slide-toggle [(ngModel)]="showHiragana" (change)="onDisplayChange()">
          Show Hiragana
        </mat-slide-toggle>
        <mat-slide-toggle [(ngModel)]="showRomaji" (change)="onDisplayChange()" [disabled]="showHiragana">
          Show Romaji
        </mat-slide-toggle>
      </div>

      <div class="vocab-grid">
        <mat-card *ngFor="let vocab of vocabulary" class="vocab-card">
          <mat-card-content (click)="startReview(vocab)" class="vocab-card-content">
            <div class="word-display">
              <div class="japanese-text">{{ vocab.word }}</div>
              <div class="reading" *ngIf="showHiragana">{{ vocab.reading }}</div>
              <div class="reading" *ngIf="showRomaji && !showHiragana">{{ vocab.romaji }}</div>
            </div>
            <div class="meaning">{{ vocab.meaning }}</div>
            <div class="part-of-speech" *ngIf="vocab.partOfSpeech">{{ vocab.partOfSpeech }}</div>
            <div class="example" *ngIf="vocab.example">
              <div class="example-text">{{ vocab.example }}</div>
              <div class="example-translation" *ngIf="vocab.exampleTranslation">{{ vocab.exampleTranslation }}</div>
            </div>
            <mat-chip *ngIf="vocab.jlpt">JLPT N{{ vocab.jlpt }}</mat-chip>
          </mat-card-content>
          <div class="pronunciation-controls" (click)="$event.stopPropagation()">
            <app-pronunciation-button [text]="vocab.word"></app-pronunciation-button>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .vocabulary-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .controls {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .vocab-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    .vocab-card {
      transition: all 0.3s;
      display: flex;
      flex-direction: column;
    }

    .vocab-card-content {
      cursor: pointer;
      flex: 1;
    }

    .vocab-card-content:hover {
      background-color: #f5f5f5;
    }

    .vocab-card:hover {
      transform: scale(1.02);
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    }

    .pronunciation-controls {
      display: flex;
      justify-content: center;
      padding: 8px;
      border-top: 1px solid #e0e0e0;
    }

    .word-display {
      text-align: center;
      margin-bottom: 15px;
    }

    .japanese-text {
      font-size: 2.5rem;
    }

    .reading {
      font-size: 1.2rem;
      color: #666;
      margin-top: 5px;
    }

    .meaning {
      font-size: 1.1rem;
      text-align: center;
      color: #333;
      margin: 10px 0;
    }

    .part-of-speech {
      font-size: 0.9rem;
      color: #999;
      text-align: center;
      font-style: italic;
    }

    .example {
      margin-top: 15px;
      padding-top: 15px;
      border-top: 1px solid #e0e0e0;
    }

    .example-text {
      font-size: 1rem;
      color: #555;
      margin-bottom: 5px;
    }

    .example-translation {
      font-size: 0.9rem;
      color: #777;
      font-style: italic;
    }
  `]
})
export class VocabularyComponent implements OnInit {
  private apiService = inject(ApiService);
  vocabulary: Vocabulary[] = [];
  showHiragana = true;
  showRomaji = false;

  ngOnInit() {
    this.loadVocabulary();
  }

  loadVocabulary() {
    this.apiService.getVocabulary().subscribe(data => {
      this.vocabulary = data;
    });
  }

  onDisplayChange() {
    if (this.showHiragana) {
      this.showRomaji = false;
    }
  }

  startReview(vocab: Vocabulary) {
    this.apiService.startReview('VOCABULARY', vocab.id).subscribe();
  }
}
