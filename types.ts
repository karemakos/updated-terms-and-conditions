
export type Page = 'home' | 'analytics' | 'about' | 'terms';

export interface GoldData {
  priceOunce: number;
  priceGram: number;
  dailyChange: number;
  weeklyChange: number;
  trend: 'up' | 'down' | 'stable';
  history: { time: string; price: number }[];
}

export type Language = 'en' | 'es' | 'ar' | 'hi';

export interface Translations {
  [key: string]: { [key: string]: string };
}
