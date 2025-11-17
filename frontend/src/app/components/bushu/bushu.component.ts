import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { ApiService } from '../../services/api.service';
import { Bushu } from '../../models/models';
import { PronunciationButtonComponent } from '../pronunciation-button/pronunciation-button.component';

@Component({
  selector: 'app-bushu',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    PronunciationButtonComponent
  ],
  template: `
    <div class="bushu-container">
      <h1>Radicals (部首)</h1>

      <mat-card>
        <mat-card-content>
          <div class="radical-grid">
            <div *ngFor="let radical of bushu" class="radical-card">
              <div class="radical-content" (click)="startReview(radical)">
                <div class="japanese-text">{{ radical.radical }}</div>
                <div class="meaning">{{ radical.meaning }}</div>
                <div class="strokes" *ngIf="radical.strokeCount">{{ radical.strokeCount }} strokes</div>
              </div>
              <div class="pronunciation-controls" (click)="$event.stopPropagation()">
                <app-pronunciation-button [text]="radical.radical"></app-pronunciation-button>
              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .bushu-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .radical-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 15px;
      padding: 20px;
    }

    .radical-card {
      text-align: center;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      transition: all 0.3s;
      display: flex;
      flex-direction: column;
    }

    .radical-content {
      padding: 20px;
      cursor: pointer;
      flex: 1;
    }

    .radical-content:hover {
      background-color: #f5f5f5;
    }

    .radical-card:hover {
      border-color: #3f51b5;
      transform: scale(1.05);
    }

    .pronunciation-controls {
      display: flex;
      justify-content: center;
      padding: 5px;
      border-top: 1px solid #e0e0e0;
    }

    .japanese-text {
      font-size: 2.5rem;
      font-family: "Noto Sans JP", "Yu Gothic", "Meiryo", sans-serif;
      margin-bottom: 10px;
    }

    .meaning {
      font-size: 1rem;
      color: #333;
      margin-top: 10px;
    }

    .strokes {
      font-size: 0.9rem;
      color: #666;
      margin-top: 5px;
    }
  `]
})
export class BushuComponent implements OnInit {
  private apiService = inject(ApiService);
  bushu: Bushu[] = [];

  ngOnInit() {
    this.loadBushu();
  }

  loadBushu() {
    this.apiService.getBushu().subscribe(data => {
      this.bushu = data;
    });
  }

  startReview(radical: Bushu) {
    this.apiService.startReview('BUSHU', radical.id).subscribe();
  }
}
