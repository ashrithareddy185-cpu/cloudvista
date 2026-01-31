
import React, { useState } from 'react';
import { MOCK_RESOURCES } from '../data';
import { Search, Filter, Download } from 'lucide-react';
import { ResourceStatus } from '../types';

const Explorer: React.FC = () => {
  const [filter, setFilter] = useState('');

  const filtered = MOCK_RESOURCES.filter(r => 
    r.name.toLowerCase().includes(filter.toLowerCase()) || 
    r.team.toLowerCase().includes(filter.toLowerCase())
  );

  const getStatusColor = (status: ResourceStatus) => {
    switch(status) {
      case 'Value-generating': return 'bg-green-100 text-green-700';
      case 'Under-utilized': return 'bg-amber-100 text-amber-700';
      case 'Idle': return 'bg-red-100 text-red-700';
      case 'Orphaned': return 'bg-red-200 text-red-900';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cost Explorer</h1>
          <p className="text-gray-500 text-sm mt-1">Granular view of individual cloud resources and their health.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg bg-white text-gray-600 hover:bg-gray-50 text-sm font-medium">
            <Filter size={16} /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg bg-white text-gray-600 hover:bg-gray-50 text-sm font-medium">
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by resource or team..." 
            className="bg-transparent border-none focus:ring-0 text-sm w-full"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white text-gray-400 text-xs font-bold uppercase tracking-wider border-b border-gray-100">
                <th className="px-6 py-4">Resource</th>
                <th className="px-6 py-4">Cloud / Region</th>
                <th className="px-6 py-4">Owner Team</th>
                <th className="px-6 py-4">Environment</th>
                <th className="px-6 py-4">Cost (MTD)</th>
                <th className="px-6 py-4">Utilization</th>
                <th className="px-6 py-4">Governance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((res) => (
                <tr key={res.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{res.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-600 font-semibold">{res.provider}</span>
                      <span className="text-xs text-gray-400">{res.region}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{res.team}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{res.environment}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">${res.cost}</td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-100 rounded-full h-2 w-24">
                      <div 
                        className={`h-2 rounded-full ${res.utilization < 20 ? 'bg-red-500' : 'bg-blue-500'}`} 
                        style={{ width: `${res.utilization}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 mt-1 block">{res.utilization}% active</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(res.status)}`}>
                      {res.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Explorer;
