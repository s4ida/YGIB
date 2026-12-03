export type PageId =
  | 'home'
  | 'about'
  | 'activities'
  | 'projects'
  | 'news'
  | 'blog'
  | 'events'
  | 'gallery'
  | 'volunteer'
  | 'contact';

export interface RouteState {
  page: PageId;
  slug?: string;
}

export interface ActivityArea {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  focusPoints: string[];
  image: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  period: string;
  statusLabel: string;
  summary: string;
  description: string[];
  objectives: string[];
  targetGroup: string;
  location: string;
  image: string;
  isSample: boolean;
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  content: string[];
  image: string;
  location: string;
  isSample: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  summary: string;
  content: string[];
  image: string;
  isSample: boolean;
}

export interface EventItem {
  slug: string;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  format: string;
  summary: string;
  description: string[];
  agenda: { time: string; topic: string }[];
  image: string;
  registrationOpen: boolean;
  isSample: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  caption: string;
  image: string;
  objectPosition?: string;
  isSample: boolean;
}

export interface SampleMetric {
  label: string;
  value: string;
  note: string;
}
