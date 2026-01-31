
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { DASHBOARD_STATS } from '../data';
import { DollarSign, ArrowUpRight, Cloud, Target } from 'lucide-react';

const COLORS = ['#2563EB', '#14B8A6', '#F59E0B', '#EF4444'];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Enterprise Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Aggregated cost metrics across all linked cloud platforms.</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Billing Period</p>
          <p className="text-sm font-semibold">October 1 - October 31, 2023</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Cost (MTD)" 
          value={`$${DASHBOARD_STATS.totalCost.toLocaleString()}`} 
          trend="+12.5%" 
          trendUp={true}
          icon={<DollarSign className="text-blue-600" size={20} />}
        />
        <StatCard 
          title="Projected Forecast" 
          value={`$${DASHBOARD_STATS.forecast.toLocaleString()}`} 
          trend="At Risk" 
          trendUp={true}
          icon={<ArrowUpRight className="text-amber-600" size={20} />}
        />
        <StatCard 
          title="Active Clouds" 
          value="3" 
          subtitle="AWS, GCP, Azure"
          icon={<Cloud className="text-teal-600" size={20} />}
        />
        <StatCard 
          title="Budget Variance" 
          value="-$2,800" 
          trend="Over Budget" 
          trendUp={true}
          icon={<Target className="text-red-600" size={20} />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart: Provider Breakdown */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">Cost by Provider</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DASHBOARD_STATS.providerBreakdown}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart: Team Breakdown */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">Cost by Team Allocation</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DASHBOARD_STATS.providerBreakdown} // reusing similar structure for demo
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {DASHBOARD_STATS.providerBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  subtitle?: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, trendUp, subtitle, icon }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
      {trend && (
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
          trendUp ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
        }`}>
          {trend}
        </span>
      )}
    </div>
    <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
  </div>
);

export default Dashboard;
