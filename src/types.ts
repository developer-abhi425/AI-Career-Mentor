export type Step = 
  | 'landing'
  | 'blogs'
  | 'about'
  | 'onboarding' 
  | 'domain_selection' 
  | 'roadmap_initial' 
  | 'assessment_short' 
  | 'roadmap_final' 
  | 'assessment_major' 
  | 'results' 
  | 'resume'
  | 'job_feed';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  course: string;
  branch: string;
  college: string;
  year: string;
  phone: string;
}

export interface CareerGoal {
  domain: 'Tech' | 'Non-Tech';
  role: string;
  skills: string[];
  nonTechCategory?: 'Teaching' | 'General';
  collegeName?: string;
  subject?: string;
}

export interface RoadmapStep {
  title: string;
  topics: string[];
  estimatedTime: string;
  status: 'pending' | 'completed';
}

export interface ChecklistItem {
  categoryName: string;
  items: string[];
}

export interface JobRequirements {
  title: string;
  description: string;
  categories: ChecklistItem[];
  expectedSalary: string;
}

export interface Roadmap {
  title: string;
  description: string;
  steps: RoadmapStep[];
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface AssessmentResult {
  score: number;
  strengths: string[];
  weaknesses: string[];
  improvementAreas: string[];
  action: 'resume' | 'review';
}
