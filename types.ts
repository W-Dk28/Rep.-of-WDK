
export interface User {
  id: string;
  email: string;
  password?: string;
  username: string;
  readProjectIds: string[];
  bookmarks: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  readTime: string;
  rating: number;
  author?: string;
  isAiRecommended?: boolean;
  status?: 'Completed' | 'Unread' | 'In Progress';
  isBookmarked?: boolean;
  major: string; 
  year?: string;
  howToMake?: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export type ModalType = 'project' | 'info' | 'settings' | 'profile' | 'auth' | null;
