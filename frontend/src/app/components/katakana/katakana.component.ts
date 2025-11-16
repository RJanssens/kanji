import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../services/api.service';
import { Katakana } from '../../models/models';

@Component({
  selector: 'app-katakana',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule
  ],
  template: `
    <div class="katakana-container">
      <h1>Katakana</h1>

      <mat-card>
        <mat-card-content>
          <div class="character-grid">
            <div *ngFor="let char of katakana" class="character-card" (click)="startReview(char)">
              <div class="japanese-text">{{ char.character }}</div>
              <div class="romaji">{{ char.romaji }}</div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .katakana-container {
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
export class KatakanaComponent implements OnInit {
  private apiService = inject(ApiService);
  katakana: Katakana[] = [];

  ngOnInit() {
    this.loadKatakana();
  }

  loadKatakana() {
    this.apiService.getKatakana().subscribe(data => {
      this.katakana = data.sort((a, b) => (a.position || 0) - (b.position || 0));
    });
  }

  startReview(char: Katakana) {
    this.apiService.startReview('KATAKANA', char.id).subscribe();
  }
}
