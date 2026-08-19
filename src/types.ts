export type CalculatorCategory = 'finance' | 'health' | 'math' | 'conversion' | 'construction';

export interface CategoryMeta {
  id: string;
  name: string;
  slug: string;
  desc: string;
  icon: string;
  color: string;
  gradient: string;
  count: number;
}

export interface CalculatorMeta {
  id: string;
  slug: string;
  name: string;
  category: CalculatorCategory;
  categoryName: string;
  categorySlug: string;
  shortDesc: string;
  iconName: string;
  popular?: boolean;
  featured?: boolean;
  recentlyAdded?: boolean;
  keywords: string[];
  formulaSummary?: string;
  metaTitle: string;
  metaDescription: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  categorySlug: string;
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  featuredImage: string;
  relatedCalculators: string[]; // calculator ids
  tags: string[];
}

export interface SavedCalculation {
  id: string;
  calculatorId: string;
  calculatorName: string;
  category?: CalculatorCategory;
  date?: string;
  timestamp?: number;
  summary: string;
  inputs: Record<string, any>;
  results: Record<string, any>;
}

export interface BreadcrumbItem {
  label: string;
  path: string;
  active?: boolean;
}

export type UnitSystem = 'imperial' | 'metric';
export type CurrencySymbol = '$' | '€' | '£' | '¥' | '₹' | 'C$' | 'A$';
