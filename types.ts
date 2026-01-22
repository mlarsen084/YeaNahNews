
export type Category = 'NZ' | 'SPORT' | 'TECH' | 'SCIENCE' | 'CARS' | 'WORLD' | 'TAKES' | 'CULTURE' | 'POLITICS' | 'TOTAL PISS-TAKE';

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  date: string;
  featuredImage: string;
  isFeatured?: boolean;
  yeaNaTake?: string;
  tags?: string[];
}
