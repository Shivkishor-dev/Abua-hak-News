export interface Comment {
  id: string;
  name: string;
  text: string;
  createdAt: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  category: string; // 'Jharkhand' | 'India' | 'World' | 'Politics' | 'Sports' | 'Entertainment' | 'Technology' | 'Education' | 'Jobs'
  image: string;
  author: string;
  createdAt: string;
  views: number;
  isBreaking: boolean;
  comments: Comment[];
  status: 'draft' | 'published';
}

export interface Advertisement {
  id: string;
  title: string;
  imageUrl: string;
  targetUrl: string;
  position: 'top_banner' | 'sidebar' | 'inline';
  active: boolean;
}

export interface BreakingNews {
  id: string;
  text: string;
  active: boolean;
  createdAt: string;
}

export interface AnalyticsSummary {
  totalViews: number;
  totalArticles: number;
  totalComments: number;
  activeAdsCount: number;
  articlesByCategory: Record<string, number>;
  topArticles: { title: string; views: number; slug: string }[];
}
