import { Timestamp } from "firebase/firestore";

interface BaseUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  avatarUrl?: string;
  createdAt?: Timestamp; // Make optional for mock data
}

export interface WorkHistory {
    jobTitle: string;
    company: string;
    duration: string;
}

export interface WorkImage {
    imageUrl: string;
    description: string;
}

export interface WorkerProfile extends BaseUser {
  role: 'worker';
  skills: string[];
  reviews?: Review[];
  bio?: string;
  workHistory?: WorkHistory[];
  workImages?: WorkImage[];
}

export interface ProviderProfile extends BaseUser {
  role: 'provider';
  companyName?: string;
}

export type User = WorkerProfile | ProviderProfile;

export interface Job {
  id: string;
  providerId: string;
  provider?: ProviderProfile; // Add optional provider profile
  title: string;
  description: string;
  location: string;
  requiredSkills: string[];
  status: 'open' | 'in-progress' | 'closed';
  postedAt: Timestamp;
}

export interface Review {
  id: string;
  workerId: string;
  providerId: string;
  jobId: string;
  rating: number; // 1-5
  comment: string;
  createdAt: Timestamp;
  providerName?: string; // Add optional provider name
}
