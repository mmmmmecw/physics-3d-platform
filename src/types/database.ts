// Database-like store (in production, use actual database)
interface ActivationCode {
  code: string;
  isUsed: boolean;
  usedBy: string | null;
  usedAt: Date | null;
  unlockedSections: string[];
}

interface User {
  id: string;
  email: string;
  password: string; // hashed
  createdAt: Date;
  activatedAt: Date | null;
  unlockedSections: string[];
  activationCodeUsed: string | null;
}

interface VideoContent {
  id: string;
  title: string;
  description: string;
  videoUrl: string; // Protected URL
  duration: number; // in seconds
  thumbnail: string;
  chapter: string;
  section: string; // 'electricity' or 'modern'
}

interface Chapter {
  id: string;
  name: string;
  description: string;
  section: string;
  order: number;
  videos: VideoContent[];
}

interface Section {
  id: string;
  name: string;
  title: string;
  description: string;
  chapters: Chapter[];
  price: number; // EGP
}

// Auth response types
interface LoginRequest {
  email: string;
  password: string;
}

interface ActivationRequest {
  code: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
  error?: string;
}

export type {
  ActivationCode,
  User,
  VideoContent,
  Chapter,
  Section,
  LoginRequest,
  ActivationRequest,
  AuthResponse
};
