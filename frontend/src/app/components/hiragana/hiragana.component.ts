import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { ApiService } from '../../services/api.service';
import { Hiragana } from '../../models/models';

@Component({
  selector: 'app-hiragana',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatTableModule
  ],
  template: `
    <div class="hiragana-container">
      <h1>Hiragana</h1>

      <mat-card>
        <mat-card-content>
          <div class="character-grid">
            <div *ngFor="let char of hiragana" class="character-card" (click)="startReview(char)">
              <div class="japanese-text">{{ char.character }}</div>
              <div class="romaji">{{ char.romaji }}</div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .hiragana-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .character-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
      gap: 15px;
      padding: 20px;
    }

    .character-card {
      text-align: center;
      padding: 20px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .character-card:hover {
      background-color: #f5f5f5;
      border-color: #3f51b5;
      transform: scale(1.05);
    }

    .japanese-text {
      font-size: 3rem;
      font-family: "Noto Sans JP", "Yu Gothic", "Meiryo", sans-serif;
    }

    .romaji {
      font-size: 1rem;
      color: #666;
      margin-top: 10px;
    }
  `]
})
export class HiraganaComponent implements OnInit {
  private apiService = inject(ApiService);
  hiragana: Hiragana[] = [];

  ngOnInit() {
    this.loadHiragana();
  }

  loadHiragana() {
    this.apiService.getHiragana().subscribe(data => {
      this.hiragana = data.sort((a, b) => (a.position || 0) - (b.position || 0));
    });
  }

  startReview(char: Hiragana) {
    this.apiService.startReview('HIRAGANA', char.id).subscribe();
  }
}
