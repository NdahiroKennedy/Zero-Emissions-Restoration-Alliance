export type FocusAreaId = 
  | 'biodiversity-restoration' 
  | 'women-cooperatives' 
  | 'sustainable-tourism' 
  | 'community-education';

export interface FocusArea {
  id: FocusAreaId;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  image: string;
  metrics: { label: string; value: string }[];
  projects: string[];
  stories: { author: string; role: string; quote: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  description: string;
  website?: string;
}
