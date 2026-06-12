export type Theme =
  | "philosophy"
  | "psychology"
  | "sociology"
  | "science_technology"
  | "business_economics"
  | "politics_public_policy"
  | "history_archaeology"
  | "literature_arts";

export interface Article {
  id: string;
  title: string;
  source: string;
  url: string;
  theme: Theme;
  estimated_minutes: number;
  date_published: string;
  is_evergreen: boolean;
}

export interface CompletedReading {
  id: string;
  user_id: string;
  article_id: string;
  completed_at: string;
  main_idea: string;
}

export interface VocabularyEntry {
  id: string;
  user_id: string;
  word: string;
  meaning: string;
  theme: Theme;
  source_article_id: string;
  added_at: string;
}
