export interface LinkItem {
  id: string;
  title: string;
  url: string;
  isActive: boolean;
  icon?: string;
}

export enum ThemeType {
  Clean = 'clean',
  Dark = 'dark',
  Gradient = 'gradient',
  Playful = 'playful',
  Elegant = 'elegant'
}

export interface ProfileData {
  // Account Info
  username: string;
  displayName: string;
  email?: string;
  phone?: string;
  avatarUrl: string;

  // Bio Page Content
  bio: string;
  links: LinkItem[];
  theme: ThemeType;
  socials: {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    github?: string;
    youtube?: string;
    tiktok?: string;
  };

  // Onboarding / Meta Data
  category?: string;
  primaryPlatform?: string;
  primaryHandle?: string;
  goals?: string[];
  referralSource?: string;
  plan?: 'free' | 'creator';
  isOnboarded?: boolean;
}

export const DEFAULT_PROFILE: ProfileData = {
  username: 'guest',
  displayName: 'New User',
  bio: 'Welcome to my SuperLink page! Check out my links below.',
  avatarUrl: 'https://picsum.photos/200/200',
  links: [
    { id: '1', title: 'My Portfolio', url: 'https://example.com', isActive: true },
  ],
  theme: ThemeType.Clean,
  socials: {},
  plan: 'free',
  isOnboarded: false
};
