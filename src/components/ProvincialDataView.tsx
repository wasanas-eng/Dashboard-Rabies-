/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { ProvinceStat } from '../types';
import { Building2, Search, TrendingUp, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface ProvincialDataViewProps {
  provinces: ProvinceStat[];
}

export default function ProvincialDataView({ provinces }: ProvincialDataViewProps) {
  const [search, setSearch] = useState('');

  const filteredProvinces = provinces.filter(p => 
    p.name.includes(search) || p.code.toLowerCase().includes(search.toLowerCase())
  );

  // Chart data preparing
  const chartData = provinces.map(p => ({
    name: p.name,
    code: p.code,
    'สัตว์ติดเชื้อ': p.infectedAnimals,
    'ผู้สัมผัสเสี่ยง': p.highRiskContacts,
  }));

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-[#006527]">ข้อมูลเปรียบเทียบสถิติรายจังหวัด</h2>
          <p className="text-sm text-[#3f4a3e]">เปรียบเทียบสัดส่วนผู้เฝ้าระวังและการฉีดเซรุ่มและวัคซีนในผู้ป่วยติดเชื้อ</p>
        </div>
        
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาตามชื่อหรือรหัสจังหวัด..."
            className="w-full bg-white border border-[#becabb] rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#188038]"
          />
          <Search size={16} className="absolute left-3.5 top-3 text-[#6f7a6d]" />
        </div>
      </div>

      {/* Grid Layout: Chart and Summary table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Comparison BarChart */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-[#becabb] shadow-xs">
          <h3 className="font-semibold text-base text-[#191c1b] mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-[#006527]" />
            <span>เปรียบเทียบจำนวนผู้สัมผัสเสี่ยงกับสัตว์ติดเชื้อ</span>
          </h3>
          
          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 10, left: -10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f2f4f2" vertical={false} />
                <XAxis dataKey="code" fontSize={11} stroke="#6f7a6d" tickLine={false} />
                <YAxis fontSize={11} stroke="#6f7a6d" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #becabb', 
                    borderRadius: '8px' 
                  }} 
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                
                {/* Bar for Infected Animals */}
                <Bar dataKey="สัตว์ติดเชื้อ" fill="#F29900" radius={[4, 4, 0, 0]} />
                
                {/* Bar for High Risk Contacts */}
                <Bar dataKey="ผู้สัมผัสเสี่ยง" fill="#0054cd" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Performance Card */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-[#becabb] shadow-xs">
          <h3 className="font-semibold text-base text-[#191c1b] mb-4 flex items-center gap-2">
            <Building2 size={18} className="text-[#006527]" />
            <span>ตารางประเมินประสิทธิภาพรายจังหวัด</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#f2f4f2] text-[#3f4a3e] border-b border-[#becabb] font-semibold uppercase">
                  <th className="py-2.5 px-3">จังหวัด</th>
                  <th className="py-2.5 px-3 text-center">มาตรการ 1 (แจ้งเหตุ)</th>
                  <th className="py-2.5 px-3 text-center">มาตรการ 2 (ตอบสนอง)</th>
                  <th className="py-2.5 px-3 text-center">มาตรการ 3 (One Health)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#becabb]/20 text-[#191c1b]">
                {filteredProvinces.map(p => (
                  <tr key={p.code} className="hover:bg-[#f8faf8]">
                    <td className="py-3 px-3 font-semibold">{p.name} ({p.code})</td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.measure1 >= 90 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {p.measure1.toFixed(1)}%
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.measure2 >= 90 ? 'bg-emerald-50 text-emerald-700' : p.measure2 >= 70 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {p.measure2.toFixed(1)}%
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.measure3 >= 90 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {p.measure3.toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <div className="bg-[#E8F0FE]/30 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
        <HelpCircle className="text-blue-600 shrink-0 mt-0.5" size={18} />
        <div className="text-xs text-[#062E6F] space-y-1">
          <p className="font-bold">เป้าหมายมาตรฐานการควบคุมโรคพิษสุนัขบ้า (MOPH standards)</p>
          <p>
            มาตรการที่ 1 (แจ้งเหตุภายใน 24 ชม.) และมาตรการที่ 3 (การทำลายเชื้อและลงพื้นที่ร่วมกัน 3 ประสาน) มีเกณฑ์ควบคุมระดับประเทศอยู่ที่ <strong>&gt;= 90%</strong> ส่วนมาตรการที่ 2 (เฝ้าระวังครบถ้วนภายใน 48 ชม.) ต้องเร่งผลักดันให้ถึงเกณฑ์ความเสถียรเพื่อป้องกันการรั่วไหลของโรคสู่ประชากร
          </p>
        </div>
      </div>
    </div>
  );
}
