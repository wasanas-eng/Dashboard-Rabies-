/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { MonthlyTrend } from '../types';

interface TrendChartCardProps {
  data: MonthlyTrend[];
}

export default function TrendChartCard({ data }: TrendChartCardProps) {
  // Custom formatters
  const formatPercentage = (value: number) => `${value}%`;

  return (
    <div className="bg-white rounded-2xl border border-[#becabb] shadow-xs p-6 h-full flex flex-col justify-between">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#006527] text-white flex items-center justify-center text-sm font-bold">5</span>
            <h2 className="font-semibold text-lg text-[#191c1b]">แนวโน้มสถานการณ์</h2>
          </div>
          
          {/* Custom legends styled exactly like the mock-up */}
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <div className="flex items-center gap-1.5 text-xs text-[#D93025] font-bold">
              <span className="w-3 h-0.5 bg-[#D93025] inline-block" />
              <span>ผู้เสียชีวิต</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#F29900] font-bold">
              <span className="w-3 h-0.5 bg-[#F29900] inline-block" />
              <span>สัตว์ติดเชื้อ</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#006527] font-bold">
              <span className="w-3 h-0.5 bg-[#006527] inline-block" />
              <span>PEP Coverage</span>
            </div>
          </div>
        </div>

        {/* Recharts Container */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 10, right: 10, left: -10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f2f4f2" vertical={false} />
              
              <XAxis 
                dataKey="month" 
                stroke="#6f7a6d" 
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              
              {/* Left Y-Axis for Patient/Animal counts */}
              <YAxis 
                yAxisId="left"
                stroke="#6f7a6d"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                domain={[0, 'auto']}
              />

              {/* Right Y-Axis for Coverage percentages */}
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke="#6f7a6d"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatPercentage}
                domain={[40, 100]}
              />

              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: '1px solid #becabb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                  fontSize: '12px',
                  fontFamily: 'sans-serif'
                }}
                labelStyle={{ fontWeight: 'bold', color: '#191c1b', marginBottom: '4px' }}
              />

              {/* Deaths line - Red */}
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="deaths" 
                name="ผู้เสียชีวิต" 
                stroke="#D93025" 
                strokeWidth={3} 
                activeDot={{ r: 6 }}
                dot={{ r: 4, strokeWidth: 2 }}
              />

              {/* Infected Animals line - Orange */}
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="infectedAnimals" 
                name="สัตว์ติดเชื้อ (ตัว)" 
                stroke="#F29900" 
                strokeWidth={3} 
                activeDot={{ r: 6 }}
                dot={{ r: 4, strokeWidth: 2 }}
              />

              {/* PEP Coverage line - Green */}
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="pepCoverage" 
                name="PEP Coverage (%)" 
                stroke="#006527" 
                strokeWidth={3} 
                activeDot={{ r: 6 }}
                dot={{ r: 4, strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="text-[10px] text-[#3f4a3e] mt-4 text-center font-semibold">
        📈 อ้างอิงสถิติรายเดือน ข้อมูลสุ่มตัวอย่างจากสถานพยาบาลระดับอำเภอและท้องถิ่น
      </div>
    </div>
  );
}
