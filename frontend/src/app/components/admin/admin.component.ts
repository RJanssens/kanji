import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { ApiService } from '../../services/api.service';
import { Vocabulary } from '../../models/models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatIconModule,
    MatDialogModule
  ],
  template: `
    <div class="admin-container">
      <h1>Admin Panel</h1>

      <mat-card>
        <mat-card-header>
          <mat-card-title>Vocabulary Management</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="form-section">
            <h3>{{ editingVocab ? 'Edit Vocabulary' : 'Add New Vocabulary' }}</h3>
            <form class="vocab-form">
              <mat-form-field class="full-width">
                <mat-label>Word (Japanese)</mat-label>
                <input matInput [(ngModel)]="vocabForm.word" name="word" required>
              </mat-form-field>

              <mat-form-field class="full-width">
                <mat-label>Reading (Hiragana)</mat-label>
                <input matInput [(ngModel)]="vocabForm.reading" name="reading" required>
              </mat-form-field>

              <mat-form-field class="full-width">
                <mat-label>Romaji</mat-label>
                <input matInput [(ngModel)]="vocabForm.romaji" name="romaji">
              </mat-form-field>

              <mat-form-field class="full-width">
                <mat-label>Meaning (English)</mat-label>
                <input matInput [(ngModel)]="vocabForm.meaning" name="meaning" required>
              </mat-form-field>

              <mat-form-field class="full-width">
                <mat-label>Part of Speech</mat-label>
                <input matInput [(ngModel)]="vocabForm.partOfSpeech" name="partOfSpeech">
              </mat-form-field>

              <mat-form-field class="full-width">
                <mat-label>JLPT Level</mat-label>
                <input matInput type="number" [(ngModel)]="vocabForm.jlpt" name="jlpt" min="1" max="5">
              </mat-form-field>

              <mat-form-field class="full-width">
                <mat-label>Example Sentence</mat-label>
                <textarea matInput [(ngModel)]="vocabForm.example" name="example" rows="2"></textarea>
              </mat-form-field>

              <mat-form-field class="full-width">
                <mat-label>Example Translation</mat-label>
                <textarea matInput [(ngModel)]="vocabForm.exampleTranslation" name="exampleTranslation" rows="2"></textarea>
              </mat-form-field>

              <div class="form-actions">
                <button mat-raised-button color="primary" (click)="saveVocabulary()" type="button">
                  {{ editingVocab ? 'Update' : 'Add' }}
                </button>
                <button mat-button (click)="cancelEdit()" type="button" *ngIf="editingVocab">
                  Cancel
                </button>
              </div>
            </form>
          </div>

          <div class="table-section">
            <h3>Existing Vocabulary</h3>
            <table mat-table [dataSource]="vocabulary" class="vocab-table">
              <ng-container matColumnDef="word">
                <th mat-header-cell *matHeaderCellDef>Word</th>
                <td mat-cell *matCellDef="let vocab" class="japanese-text">{{ vocab.word }}</td>
              </ng-container>

              <ng-container matColumnDef="reading">
                <th mat-header-cell *matHeaderCellDef>Reading</th>
                <td mat-cell *matCellDef="let vocab">{{ vocab.reading }}</td>
              </ng-container>

              <ng-container matColumnDef="meaning">
                <th mat-header-cell *matHeaderCellDef>Meaning</th>
                <td mat-cell *matCellDef="let vocab">{{ vocab.meaning }}</td>
              </ng-container>

              <ng-container matColumnDef="jlpt">
                <th mat-header-cell *matHeaderCellDef>JLPT</th>
                <td mat-cell *matCellDef="let vocab">{{ vocab.jlpt ? 'N' + vocab.jlpt : '-' }}</td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let vocab">
                  <button mat-icon-button (click)="editVocabulary(vocab)">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" (click)="deleteVocabulary(vocab)">
                    <mat-icon>delete</mat-icon>
                  </button>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .admin-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .form-section {
      margin-bottom: 40px;
    }

    .vocab-form {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin-top: 20px;
    }

    .full-width {
      width: 100%;
    }

    .form-actions {
      grid-column: 1 / -1;
      display: flex;
      gap: 10px;
      margin-top: 20px;
    }

    .table-section {
      margin-top: 40px;
    }

    .vocab-table {
      width: 100%;
      margin-top: 20px;
    }

    .japanese-text {
      font-size: 1.2rem;
    }
  `]
})
export class AdminComponent implements OnInit {
  private apiService = inject(ApiService);

  vocabulary: Vocabulary[] = [];
  displayedColumns = ['word', 'reading', 'meaning', 'jlpt', 'actions'];
  editingVocab: Vocabulary | null = null;

  vocabForm: Partial<Vocabulary> = {
    word: '',
    reading: '',
    meaning: '',
    romaji: '',
    partOfSpeech: '',
    example: '',
    exampleTranslation: ''
  };

  ngOnInit() {
    this.loadVocabulary();
  }

  loadVocabulary() {
    this.apiService.getVocabulary().subscribe(data => {
      this.vocabulary = data;
    });
  }

  saveVocabulary() {
    if (this.editingVocab) {
      this.apiService.updateVocabulary(this.editingVocab.id, this.vocabForm as Vocabulary).subscribe(() => {
        this.loadVocabulary();
        this.resetForm();
      });
    } else {
      this.apiService.createVocabulary(this.vocabForm as Vocabulary).subscribe(() => {
        this.loadVocabulary();
        this.resetForm();
      });
    }
  }

  editVocabulary(vocab: Vocabulary) {
    this.editingVocab = vocab;
    this.vocabForm = { ...vocab };
  }

  deleteVocabulary(vocab: Vocabulary) {
    if (confirm(`Are you sure you want to delete "${vocab.word}"?`)) {
      this.apiService.deleteVocabulary(vocab.id).subscribe(() => {
        this.loadVocabulary();
      });
    }
  }

  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.editingVocab = null;
    this.vocabForm = {
      word: '',
      reading: '',
      meaning: '',
      romaji: '',
      partOfSpeech: '',
      example: '',
      exampleTranslation: ''
    };
  }
}
