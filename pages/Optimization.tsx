
import React, { useState } from 'react';
import { RECOMMENDATIONS } from '../data';
import { CheckCircle, XCircle, MessageSquare, Sparkles } from 'lucide-react';

const Optimization: React.FC = () => {
  const [justifications, setJustifications] = useState<Record<string, string>>({});

  const handleAction = (id: string, action: 'accept' | 'ignore') => {
    alert(`Request to ${action} recommendation ${id} sent to governance board.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Optimization Center</h1>
          <p className="text-gray-500 text-sm mt-1">AI-driven recommendations to reduce waste without disrupting workflows.</p>
        </div>
        <div className="bg-teal-50 text-teal-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold border border-teal-100">
          <Sparkles size={16} /> Total Potential Savings: $1,125/mo
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {RECOMMENDATIONS.map((rec) => (
          <div key={rec.id} className="bg-white rounded-lg border border-gray-100 shadow-sm flex flex-col">
            <div className="p-6 border-b border-gray-50 flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">High Impact</span>
                <span className="text-lg font-bold text-green-600">${rec.savings} SAVINGS</span>
              </div>
              <h3 className="font-bold text-gray-900">{rec.resourceName}</h3>
              <p className="text-sm text-blue-700 font-medium mt-1">{rec.action}</p>
              <p className="text-sm text-gray-500 mt-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                &ldquo;{rec.reason}&rdquo;
              </p>
            </div>
            
            <div className="p-4 bg-gray-50">
              <div className="mb-4">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 flex items-center gap-1">
                  <MessageSquare size={12} /> Justification (if ignoring)
                </label>
                <input 
                  type="text"
                  placeholder="e.g. Scaling up next week..."
                  className="w-full text-sm bg-white border border-gray-200 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500 outline-none"
                  value={justifications[rec.id] || ''}
                  onChange={(e) => setJustifications({...justifications, [rec.id]: e.target.value})}
                />
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleAction(rec.id, 'accept')}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
                >
                  <CheckCircle size={16} /> Apply Action
                </button>
                <button 
                  onClick={() => handleAction(rec.id, 'ignore')}
                  className="px-4 border border-gray-200 bg-white text-gray-600 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors"
                >
                  <XCircle size={16} /> Ignore
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 mt-8">
        <h3 className="font-bold text-blue-900 mb-2">Governance Note</h3>
        <p className="text-sm text-blue-800 opacity-80 leading-relaxed">
          CloudGov prioritizes <strong>Behavioral Optimization</strong>. We don&apos;t force shutdowns; we provide the data for your teams to make responsible decisions. High scores lead to increased budget flexibility for your project.
        </p>
      </div>
    </div>
  );
};

export default Optimization;
