export interface FilterState {
  evaluation: string;
  year: string;
  network: string;
}

export interface ParticipationData {
  rate: number;
  predicted: number;
  present: number;
  effective: number;
}

export interface StudentProfile {
  name: string;
  count: number;
  percentage: number;
  color: string;
  level?: number; // 0 for total, 1-4 for specific levels
}

export interface MetricDetail {
  category: string;
  label: string;
  icon: 'book' | 'clock' | 'target' | 'lightbulb';
  preReader: string | number;
  beginner: string | number;
  fluent: string | number;
  max?: number; // For "X out of Y" display
}

export interface SchoolData {
  name: string;
  predicted: number;
  evaluated: number;
  participation: number;
  preReaderTotal: number;
  n1: number;
  n2: number;
  n3: number;
  n4: number;
  beginner: number;
  fluent: number;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}