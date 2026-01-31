
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { AlertTriangle, Info } from 'lucide-react';

const forecastData = [
  { day: 'Oct 01', actual: 500, forecast: 500 },
  { day: 'Oct 05', actual: 2600, forecast: 2600 },
  { day: 'Oct 10', actual: 5400, forecast: 5400 },
  { day: 'Oct 15', actual: 8200, forecast: 8200 },
  { day: 'Oct 20', actual: 11000, forecast: 11000 },
  { day: 'Oct 25', actual: null, forecast: 14500 },
  { day: 'Oct 30', actual: null, forecast: 18500 },
  { day: 'Nov 04', actual: null, forecast: 22800 },
];

const Forecast: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Forecast & Budget Control</h1>
        <p className="text-gray-500 text-sm mt-1">Intelligent projection based on current consumption velocity.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
          <h2 className="text-lg font-semibold mb-6">Spend Trend vs. Projection</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="actual" stroke="#2563EB" fillOpacity={1} fill="url(#colorActual)" strokeWidth={2} />
                <Line type="monotone" dataKey="forecast" stroke="#2563EB" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-4 text-xs">
            <div className="flex items-center gap-1"><div className="w-3 h-1 bg-blue-600" /> Actual Spend</div>
            <div className="flex items-center gap-1"><div className="w-3 h-1 border-t border-dashed border-blue-600" /> Projected Path</div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-red-50 p-6 rounded-lg border border-red-100">
            <div className="flex gap-3 text-red-700">
              <AlertTriangle className="shrink-0" />
              <div>
                <h3 className="font-bold">Budget Exhaustion Alert</h3>
                <p className="text-sm mt-1">Based on current trajectory, the $20,000 monthly budget will be exceeded in <strong>4 days</strong> (Oct 29).</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Info size={16} className="text-blue-500" />
              Why did cost spike?
            </h3>
            <div className="mt-4 space-y-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-400 font-bold uppercase">Oct 12 - New Cluster</p>
                <p className="text-sm text-gray-700">ML Training job started on AWS US-West-2, adding ~$120/day.</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-400 font-bold uppercase">Oct 18 - Data Ingress</p>
                <p className="text-sm text-gray-700">High egress fees from Azure Storage to external CDN noted.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forecast;
