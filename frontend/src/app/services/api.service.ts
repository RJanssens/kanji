import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Hiragana, Katakana, Bushu, Kanji, Vocabulary, Grammar, ReviewItem, ReviewSubmission } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8081/api';

  // Hiragana
  getHiragana(): Observable<Hiragana[]> {
    return this.http.get<Hiragana[]>(`${this.baseUrl}/hiragana`);
  }

  getHiraganaById(id: number): Observable<Hiragana> {
    return this.http.get<Hiragana>(`${this.baseUrl}/hiragana/${id}`);
  }

  // Katakana
  getKatakana(): Observable<Katakana[]> {
    return this.http.get<Katakana[]>(`${this.baseUrl}/katakana`);
  }

  getKatakanaById(id: number): Observable<Katakana> {
    return this.http.get<Katakana>(`${this.baseUrl}/katakana/${id}`);
  }

  // Bushu
  getBushu(): Observable<Bushu[]> {
    return this.http.get<Bushu[]>(`${this.baseUrl}/bushu`);
  }

  getBushuById(id: number): Observable<Bushu> {
    return this.http.get<Bushu>(`${this.baseUrl}/bushu/${id}`);
  }

  // Kanji
  getKanji(): Observable<Kanji[]> {
    return this.http.get<Kanji[]>(`${this.baseUrl}/kanji`);
  }

  getKanjiById(id: number): Observable<Kanji> {
    return this.http.get<Kanji>(`${this.baseUrl}/kanji/${id}`);
  }

  getKanjiByJlpt(level: number): Observable<Kanji[]> {
    return this.http.get<Kanji[]>(`${this.baseUrl}/kanji/jlpt/${level}`);
  }

  // Vocabulary
  getVocabulary(): Observable<Vocabulary[]> {
    return this.http.get<Vocabulary[]>(`${this.baseUrl}/vocabulary`);
  }

  getVocabularyById(id: number): Observable<Vocabulary> {
    return this.http.get<Vocabulary>(`${this.baseUrl}/vocabulary/${id}`);
  }

  getVocabularyByJlpt(level: number): Observable<Vocabulary[]> {
    return this.http.get<Vocabulary[]>(`${this.baseUrl}/vocabulary/jlpt/${level}`);
  }

  createVocabulary(vocab: Vocabulary): Observable<Vocabulary> {
    return this.http.post<Vocabulary>(`${this.baseUrl}/vocabulary`, vocab);
  }

  updateVocabulary(id: number, vocab: Vocabulary): Observable<Vocabulary> {
    return this.http.put<Vocabulary>(`${this.baseUrl}/vocabulary/${id}`, vocab);
  }

  deleteVocabulary(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/vocabulary/${id}`);
  }

  // Grammar
  getGrammar(): Observable<Grammar[]> {
    return this.http.get<Grammar[]>(`${this.baseUrl}/grammar`);
  }

  getGrammarById(id: number): Observable<Grammar> {
    return this.http.get<Grammar>(`${this.baseUrl}/grammar/${id}`);
  }

  getGrammarByJlpt(level: number): Observable<Grammar[]> {
    return this.http.get<Grammar[]>(`${this.baseUrl}/grammar/jlpt/${level}`);
  }

  // Reviews
  getDueReviews(): Observable<ReviewItem[]> {
    return this.http.get<ReviewItem[]>(`${this.baseUrl}/reviews/due`);
  }

  getProgress(): Observable<ReviewItem[]> {
    return this.http.get<ReviewItem[]>(`${this.baseUrl}/reviews/progress`);
  }

  startReview(itemType: string, itemId: number): Observable<ReviewItem> {
    return this.http.post<ReviewItem>(`${this.baseUrl}/reviews/start`, null, {
      params: { itemType, itemId: itemId.toString() }
    });
  }

  submitReview(submission: ReviewSubmission): Observable<ReviewItem> {
    return this.http.post<ReviewItem>(`${this.baseUrl}/reviews/submit`, submission);
  }
}
