export interface Review {
  id: string;
  author: string;
  avatarUrl: string;
  rating: number; // 1-10
  content: string;
  date: string;
}

export interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  coverUrl: string;
  description: string;
  releaseYear: number;
  director: string;
  genres: string[];
  reviews: Review[];
}

export interface AIAnalysisResult {
  summary: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  pros: string[];
  cons: string[];
}

export enum ViewState {
  HOME = 'HOME',
  DETAIL = 'DETAIL',
}