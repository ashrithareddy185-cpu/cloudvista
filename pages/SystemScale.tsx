
import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { ShieldAlert, Info, Scale } from 'lucide-react';

const SystemScale: React.FC = () => {
  const [scale, setScale] = useState(1);
  const [efficiency, setEfficiency] = useState(0.8);

  const simulationData = useMemo(() => {
    const months = ['Current', '3 Months', '6 Months', '12 Months'];
    const growthRates = [1, 1.2, 1.5, 2.2];
    
    return months.map((month, idx) => {
      const baseCost = 20000 * growthRates[idx] * scale;
      const actualCost = baseCost;
      const optimizedCost = baseCost * efficiency;
      const waste = actualCost - optimizedCost;

      return {
        month,
        Value: Math.round(optimizedCost),
        Waste: Math.round(waste),
      };
    });
  }, [scale, efficiency]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Scale-Aware Insights</h1>
        <p className="text-gray-500 mt-2">Simulate how your current cloud patterns will impact the bottom line as the organization grows.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Controls */}
        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm space-y-8">
          <h2 className="font-bold text-gray-900 flex items-center gap-2">
            <Scale size={18} className="text-blue-600" />
            Growth Scenarios
          </h2>
          
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-gray-700">Organization Scale (Users/Load)</span>
              <input 
                type="range" 
                min="1" 
                max="10" 
                step="0.5" 
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 mt-2" 
                value={scale}
                onChange={(e) => setScale(parseFloat(e.target.value))}
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>1x (Current)</span>
                <span>10x (Enterprise)</span>
              </div>
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-gray-700">Governance Efficiency</span>
              <input 
                type="range" 
                min="0.4" 
                max="1" 
                step="0.05" 
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-500 mt-2" 
                value={efficiency}
                onChange={(e) => setEfficiency(parseFloat(e.target.value))}
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Loose (Wastage)</span>
                <span>Strict (Optimal)</span>
              </div>
            </label>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <h4 className="text-sm font-bold text-blue-900 flex items-center gap-1 mb-1">
              <Info size={14} /> Adaptive Thresholds
            </h4>
            <p className="text-xs text-blue-800 opacity-70">
              At {scale}x scale, CloudGov triggers <strong>{scale > 5 ? 'Hard Alerts' : 'Soft Advisories'}</strong> and requires justification for all resources costing &gt; ${Math.round(5000 / scale)}.
            </p>
          </div>
        </div>

        {/* Chart View */}
        <div className="md:col-span-2 bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
          <h2 className="text-lg font-semibold mb-6">Compounding Cost Projections</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={simulationData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Value" stackId="a" fill="#2563EB" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Waste" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-8 flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-100 text-amber-900">
            <ShieldAlert className="shrink-0 mt-1" size={18} />
            <p className="text-sm leading-relaxed">
              <strong>Scale Warning:</strong> At this rate, technical debt and idle resources will account for 
              <span className="font-bold underline mx-1">
                ${Math.round(simulationData[3].Waste).toLocaleString()}
              </span> 
              of your monthly bill in 12 months. Early behavioral optimization today prevents exponential waste tomorrow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemScale;
