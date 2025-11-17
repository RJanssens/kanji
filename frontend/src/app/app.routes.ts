import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'hiragana',
    loadComponent: () => import('./components/hiragana/hiragana.component').then(m => m.HiraganaComponent),
    canActivate: [authGuard]
  },
  {
    path: 'katakana',
    loadComponent: () => import('./components/katakana/katakana.component').then(m => m.KatakanaComponent),
    canActivate: [authGuard]
  },
  {
    path: 'bushu',
    loadComponent: () => import('./components/bushu/bushu.component').then(m => m.BushuComponent),
    canActivate: [authGuard]
  },
  {
    path: 'kanji',
    loadComponent: () => import('./components/kanji/kanji.component').then(m => m.KanjiComponent),
    canActivate: [authGuard]
  },
  {
    path: 'vocabulary',
    loadComponent: () => import('./components/vocabulary/vocabulary.component').then(m => m.VocabularyComponent),
    canActivate: [authGuard]
  },
  {
    path: 'grammar',
    loadComponent: () => import('./components/grammar/grammar.component').then(m => m.GrammarComponent),
    canActivate: [authGuard]
  },
  {
    path: 'reviews',
    loadComponent: () => import('./components/reviews/reviews.component').then(m => m.ReviewsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'admin',
    loadComponent: () => import('./components/admin/admin.component').then(m => m.AdminComponent),
    canActivate: [authGuard, adminGuard]
  }
];
