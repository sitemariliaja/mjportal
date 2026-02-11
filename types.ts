
export enum Category {
  POLICIA = 'POLÍCIA',
  POLITICA = 'POLÍTICA',
  MUNDO = 'MUNDO',
  CIDADE = 'CIDADE',
  HOME = 'HOME'
}

export type UserRole = 'ADMIN' | 'COLABORADOR';
export type UserStatus = 'PENDING' | 'ACTIVE';

export interface User {
  id: string;
  username: string;
  password?: string; // Campo adicionado para persistência de senhas
  role: UserRole;
  status: UserStatus;
}

export interface NewsContent {
  type: 'text' | 'image' | 'video' | 'audio' | 'youtube' | 'link';
  value: string;
  label?: string; // For links
}

export interface NewsArticle {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  thumbnail: string;
  author: string;
  date: string;
  content: NewsContent[];
  isFeatured?: boolean;
  views: number; // New field for click tracking
}

export interface SiteStats {
  dailyVisits: Record<string, number>; // Format "YYYY-MM-DD": count
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}
