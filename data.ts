
import { Resource, TeamData, Recommendation } from './types';

export const MOCK_RESOURCES: Resource[] = [
  { id: '1', name: 'prod-db-cluster', provider: 'AWS', region: 'us-east-1', team: 'Data Engine', environment: 'Prod', cost: 1240, utilization: 88, status: 'Value-generating' },
  { id: '2', name: 'dev-k8s-node', provider: 'Azure', region: 'west-us', team: 'Frontend', environment: 'Dev', cost: 450, utilization: 12, status: 'Under-utilized' },
  { id: '3', name: 'staging-storage-bucket', provider: 'GCP', region: 'europe-west1', team: 'Backend', environment: 'Staging', cost: 120, utilization: 5, status: 'Idle' },
  { id: '4', name: 'ml-training-job', provider: 'AWS', region: 'us-west-2', team: 'ML Ops', environment: 'Prod', cost: 3200, utilization: 95, status: 'Value-generating' },
  { id: '5', name: 'legacy-app-server', provider: 'Azure', region: 'east-us', team: 'Backend', environment: 'Prod', cost: 890, utilization: 0, status: 'Orphaned' },
  { id: '6', name: 'api-gateway-test', provider: 'GCP', region: 'asia-east1', team: 'Frontend', environment: 'Dev', cost: 55, utilization: 25, status: 'Under-utilized' },
];

export const TEAM_INSIGHTS: TeamData[] = [
  { name: 'Data Engine', monthlySpend: 5400, optimizationScore: 92, trend: [5000, 5100, 5200, 5400] },
  { name: 'Frontend', monthlySpend: 2100, optimizationScore: 78, trend: [1800, 1950, 2050, 2100] },
  { name: 'Backend', monthlySpend: 4200, optimizationScore: 65, trend: [3500, 3800, 4100, 4200] },
  { name: 'ML Ops', monthlySpend: 8900, optimizationScore: 95, trend: [7000, 7500, 8200, 8900] },
];

export const RECOMMENDATIONS: Recommendation[] = [
  { id: 'r1', resourceName: 'dev-k8s-node', action: 'Right-size instance to t3.medium', savings: 150, reason: 'Current utilization is consistently below 15%.' },
  { id: 'r2', resourceName: 'staging-storage-bucket', action: 'Move to Archive Storage', savings: 85, reason: 'No access observed in the last 30 days.' },
  { id: 'r3', resourceName: 'legacy-app-server', action: 'Deprovision resources', savings: 890, reason: 'Orphaned resource with no active connections.' },
];

export const DASHBOARD_STATS = {
  totalCost: 20655,
  costChange: 12.5,
  providerBreakdown: [
    { name: 'AWS', value: 12400 },
    { name: 'Azure', value: 5255 },
    { name: 'GCP', value: 3000 },
  ],
  forecast: 22800,
  budget: 20000,
};
