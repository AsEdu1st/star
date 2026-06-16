export interface StaffMember {
  id: string;
  name: string;
  branch: string;
  count: number;
  img?: string;
}

export interface CompetitionSettings {
  targetCount: number;
  endDate: string; // YYYY-MM-DD
  title: string;
  companyName: string;
}

export interface CompetitionStats {
  totalStaff: number;
  totalConnections: number;
  achievedTargetCount: number;
  averageConnections: number;
  topCount: number;
}
