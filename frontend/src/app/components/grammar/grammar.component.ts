import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { ApiService } from '../../services/api.service';
import { Grammar } from '../../models/models';
import { PronunciationButtonComponent } from '../pronunciation-button/pronunciation-button.component';

@Component({
  selector: 'app-grammar',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatExpansionModule,
    MatChipsModule,
    PronunciationButtonComponent
  ],
  template: `
    <div class="grammar-container">
      <h1>Grammar Reference (文法)</h1>

      <mat-accordion>
        <mat-expansion-panel *ngFor="let item of grammar">
          <mat-expansion-panel-header>
            <mat-panel-title>
              <div class="title-with-pronunciation">
                <span>{{ item.title }}</span>
                <span class="pronunciation-inline" (click)="$event.stopPropagation()">
                  <app-pronunciation-button [text]="item.structure || item.title"></app-pronunciation-button>
                </span>
              </div>
            </mat-panel-title>
            <mat-panel-description>
              <mat-chip *ngIf="item.jlpt">JLPT N{{ item.jlpt }}</mat-chip>
              <mat-chip *ngIf="item.category">{{ item.category }}</mat-chip>
            </mat-panel-description>
          </mat-expansion-panel-header>

          <div class="grammar-content">
            <div class="section" *ngIf="item.structure">
              <h3>Structure</h3>
              <p>{{ item.structure }}</p>
            </div>

            <div class="section">
              <h3>Explanation</h3>
              <p>{{ item.explanation }}</p>
            </div>

            <div class="section" *ngIf="item.examples">
              <h3>Examples</h3>
              <pre>{{ item.examples }}</pre>
            </div>
          </div>
        </mat-expansion-panel>
      </mat-accordion>
    </div>
  `,
  styles: [`
    .grammar-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 20px;
    }

    .title-with-pronunciation {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
    }

    .pronunciation-inline {
      display: inline-flex;
      margin-left: auto;
    }

    .grammar-content {
      padding: 20px 0;
    }

    .section {
      margin-bottom: 20px;
    }

    .section h3 {
      color: #3f51b5;
      margin-bottom: 10px;
    }

    .section p {
      line-height: 1.6;
      color: #333;
    }

    .section pre {
      white-space: pre-wrap;
      background-color: #f5f5f5;
      padding: 15px;
      border-radius: 4px;
      font-family: "Noto Sans JP", "Yu Gothic", "Meiryo", monospace;
      line-height: 1.8;
    }
  `]
})
export class GrammarComponent implements OnInit {
  private apiService = inject(ApiService);
  grammar: Grammar[] = [];

  ngOnInit() {
    this.loadGrammar();
  }

  loadGrammar() {
    this.apiService.getGrammar().subscribe(data => {
      this.grammar = data;
    });
  }
}
