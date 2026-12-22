export type MediaOrientation = 'portrait' | 'landscape';

export interface MediaItem {
  id?: string;
  type: 'image' | 'video';
  url: string;
  name?: string;
  size?: number;
  isCover?: boolean;
  thumbnail?: string;
  orientation?: MediaOrientation;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  client: string;
  year: string;
  image: string;
  gallery?: MediaItem[];
  videoPreviewUrl?: string;
  tags?: string[];
  overview?: string;
  strategy?: string;
  concept?: string;
  scope?: string[];
  tools?: string[];
  featured?: boolean;
  subtitle?: string;
  summary?: string;
  createdAt?: string | number;
  uploadedAt?: string | number;
}

export interface ContentSnapshot {
  updatedAt?: string;
  syncedAt?: string;
  source?: string;
  count?: number;
  projects: Project[];
}
