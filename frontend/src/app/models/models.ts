export interface Hiragana {
  id: number;
  character: string;
  romaji: string;
  example?: string;
  strokeOrder?: string;
  position?: number;
}

export interface Katakana {
  id: number;
  character: string;
  romaji: string;
  example?: string;
  strokeOrder?: string;
  position?: number;
}

export interface Bushu {
  id: number;
  radical: string;
  meaning: string;
  reading?: string;
  strokeCount?: number;
  examples?: string;
  position?: string;
}

export interface Kanji {
  id: number;
  character: string;
  meaning: string;
  onReading?: string;
  kunReading?: string;
  strokeCount?: number;
  bushu?: Bushu;
  jlpt?: number;
  grade?: number;
  examples?: string;
  strokeOrder?: string;
}

export interface Vocabulary {
  id: number;
  word: string;
  reading: string;
  meaning: string;
  romaji?: string;
  jlpt?: number;
  example?: string;
  exampleTranslation?: string;
  partOfSpeech?: string;
}

export interface Grammar {
  id: number;
  title: string;
  explanation: string;
  structure?: string;
  examples?: string;
  jlpt?: number;
  category?: string;
}

export interface ReviewItem {
  id: number;
  userId: string;
  itemType: string;
  itemId: number;
  srsLevel: number;
  nextReview: string;
  lastReview?: string;
  correctCount: number;
  incorrectCount: number;
}

export interface ReviewSubmission {
  reviewItemId: number;
  correct: boolean;
}
