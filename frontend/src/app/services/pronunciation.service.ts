import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PronunciationService {
  private synth: SpeechSynthesis;
  private voices: SpeechSynthesisVoice[] = [];
  private japaneseVoice: SpeechSynthesisVoice | null = null;
  private isInitialized = false;

  constructor() {
    this.synth = window.speechSynthesis;
    this.loadVoices();
  }

  private loadVoices(): void {
    // Load voices - may need to wait for them to be available
    const loadVoicesImpl = () => {
      this.voices = this.synth.getVoices();

      // Find Japanese voice - prefer ja-JP
      this.japaneseVoice = this.voices.find(voice =>
        voice.lang === 'ja-JP'
      ) || this.voices.find(voice =>
        voice.lang.startsWith('ja')
      ) || null;

      if (this.japaneseVoice) {
        this.isInitialized = true;
        console.log('Japanese voice found:', this.japaneseVoice.name);
      } else {
        console.warn('No Japanese voice found. Available voices:',
          this.voices.map(v => `${v.name} (${v.lang})`));
      }
    };

    // Load voices immediately if available
    loadVoicesImpl();

    // Also listen for voiceschanged event (some browsers load voices async)
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = loadVoicesImpl;
    }
  }

  /**
   * Speak the given Japanese text
   * @param text - The Japanese text to pronounce
   * @param rate - Speech rate (0.1 to 10, default 1.0)
   * @param pitch - Voice pitch (0 to 2, default 1.0)
   */
  speak(text: string, rate: number = 1.0, pitch: number = 1.0): void {
    if (!text || text.trim() === '') {
      console.warn('No text provided for pronunciation');
      return;
    }

    // Cancel any ongoing speech
    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Use Japanese voice if available
    if (this.japaneseVoice) {
      utterance.voice = this.japaneseVoice;
    }

    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    utterance.pitch = pitch;

    // Error handling
    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
    };

    this.synth.speak(utterance);
  }

  /**
   * Stop any ongoing speech
   */
  stop(): void {
    this.synth.cancel();
  }

  /**
   * Check if a Japanese voice is available
   */
  isJapaneseVoiceAvailable(): boolean {
    return this.isInitialized && this.japaneseVoice !== null;
  }

  /**
   * Get list of available Japanese voices
   */
  getJapaneseVoices(): SpeechSynthesisVoice[] {
    return this.voices.filter(voice => voice.lang.startsWith('ja'));
  }

  /**
   * Check if speech synthesis is supported
   */
  isSupported(): boolean {
    return 'speechSynthesis' in window;
  }
}
