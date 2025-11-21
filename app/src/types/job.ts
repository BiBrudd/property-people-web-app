export type UUID = string
export type MilestoneStatus = 'pending' | 'held' | 'released'
export type JobStatus = 'draft' | 'quoted' | 'accepted' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
export interface Milestone { id?: UUID; title: string; description?: string | null; amount_cents: number; due_order: number; status?: MilestoneStatus }
export interface Job { id: UUID; title: string; scope: string; homeowner_id: UUID; location: string; status: JobStatus; milestones: Milestone[]; created_at: string }
export interface NewJob { title: string; scope: string; homeowner_id: UUID; location: string; desired_dates: string[] }
export interface Provider { 
  id: UUID; 
  name: string; 
  rating: number; 
  coverage_areas: string[]; 
  skills: string[];
  profileImage?: string;
  portfolioImages?: string[];
  description?: string;
  yearsExperience?: number;
  completedJobs?: number;
}
