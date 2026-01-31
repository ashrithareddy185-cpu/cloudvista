
import React from 'react';
import { TEAM_INSIGHTS } from '../data';
import { LineChart, Line, ResponsiveContainer, XAxis, Tooltip } from 'recharts';
import { Trophy, TrendingDown, TrendingUp, HelpCircle } from 'lucide-react';

const Teams: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Team Insights & Accountability</h1>
          <p className="text-gray-500 text-sm mt-1">Driving cost awareness through departmental transparency.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TEAM_INSIGHTS.map((team) => (
          <div key={team.name} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 flex justify-between items-center bg-gray-50 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{team.name}</h3>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">Owner: Team Lead</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-blue-600 font-bold text-2xl">
                  {team.optimizationScore}
                  <Trophy size={20} className="text-amber-400" />
                </div>
                <p className="text-xs text-gray-400 font-bold uppercase">Optim Score</p>
              </div>
            </div>
            
            <div className="p-6 grid grid-cols-2 gap-6 items-center">
              <div>
                <p className="text-sm text-gray-500">Monthly Spending</p>
                <p className="text-2xl font-bold text-gray-900">${team.monthlySpend.toLocaleString()}</p>
                <div className={`flex items-center gap-1 text-xs font-bold mt-1 ${team.trend[3] > team.trend[2] ? 'text-red-500' : 'text-green-500'}`}>
                   {team.trend[3] > team.trend[2] ? <TrendingUp size={14}/> : <TrendingDown size={14} />}
                   {Math.abs(((team.trend[3] - team.trend[2]) / team.trend[2]) * 100).toFixed(1)}% vs Last Month
                </div>
              </div>

              <div className="h-20 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={team.trend.map((val, i) => ({ val, i }))}>
                    <Line type="monotone" dataKey="val" stroke="#2563EB" strokeWidth={2} dot={false} />
                    <Tooltip />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-50 bg-white flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center gap-1">
                <HelpCircle size={12} /> Optimization score based on waste vs scale.
              </span>
              <button className="text-blue-600 font-bold hover:underline">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teams;
