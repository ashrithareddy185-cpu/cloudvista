
export type CloudProvider = 'AWS' | 'Azure' | 'GCP';
export type ResourceStatus = 'Value-generating' | 'Under-utilized' | 'Idle' | 'Orphaned';

export interface Resource {
  id: string;
  name: string;
  provider: CloudProvider;
  region: string;
  team: string;
  environment: 'Prod' | 'Dev' | 'Staging';
  cost: number;
  utilization: number;
  status: ResourceStatus;
}

export interface TeamData {
  name: string;
  monthlySpend: number;
  optimizationScore: number;
  trend: number[];
}

export interface Recommendation {
  id: string;
  resourceName: string;
  action: string;
  savings: number;
  reason: string;
}
