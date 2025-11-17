import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PronunciationService } from '../../services/pronunciation.service';

@Component({
  selector: 'app-pronunciation-button',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTooltipModule],
  template: `
    <button
      mat-icon-button
      [color]="color"
      [disabled]="!text || !isSupported"
      (click)="playPronunciation()"
      [matTooltip]="getTooltip()"
      [attr.aria-label]="'Pronounce: ' + text"
    >
      <mat-icon [class.playing]="isPlaying">{{ isPlaying ? 'volume_up' : 'volume_off' }}</mat-icon>
    </button>
  `,
  styles: [`
    mat-icon.playing {
      animation: pulse 0.5s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.2);
      }
    }

    button[disabled] {
      opacity: 0.3;
    }
  `]
})
export class PronunciationButtonComponent {
  @Input() text: string = '';
  @Input() rate: number = 1.0;
  @Input() color: string = 'primary';

  private pronunciationService = inject(PronunciationService);
  isPlaying = false;
  isSupported = false;

  constructor() {
    this.isSupported = this.pronunciationService.isSupported();
  }

  playPronunciation(): void {
    if (!this.text) {
      return;
    }

    this.isPlaying = true;
    this.pronunciationService.speak(this.text, this.rate);

    // Reset playing state after estimated duration
    // Rough estimate: 2 characters per second at rate 1.0
    const estimatedDuration = (this.text.length / 2 / this.rate) * 1000;
    setTimeout(() => {
      this.isPlaying = false;
    }, estimatedDuration + 500);
  }

  getTooltip(): string {
    if (!this.isSupported) {
      return 'Audio pronunciation not supported in this browser';
    }
    if (!this.text) {
      return 'No text to pronounce';
    }
    return 'Play pronunciation';
  }
}
