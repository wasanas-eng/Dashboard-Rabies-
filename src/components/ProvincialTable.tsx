/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, ArrowDown, Search } from 'lucide-react';
import { ProvinceStat } from '../types';

interface ProvincialTableProps {
  provinces: ProvinceStat[];
  selectedProvince: string | null;
  onSelectProvince: (code: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function ProvincialTable({
  provinces,
  selectedProvince,
  onSelectProvince,
  searchQuery,
  onSearchChange,
}: ProvincialTableProps) {
  
  // Filter provinces by search query
  const filteredProvinces = provinces.filter(p => 
    p.name.includes(searchQuery) || p.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-[#006527]';
    if (percentage >= 70) return 'bg-[#F29900]';
    return 'bg-[#D93025]';
  };

  const getTrendIcon = (code: string, type: 'risk' | 'animal') => {
    // Exact trends from mock-up image
    if (type === 'risk') {
      if (code === 'UB') return <ArrowDown size={14} className="text-[#006527]" />;
      if (code === 'SSK') return <ArrowUp size={14} className="text-[#D93025]" />;
      if (code === 'ATG') return <ArrowDown size={14} className="text-[#006527]" />;
      if (code === 'SIS') return <ArrowUp size={14} className="text-[#D93025]" />;
      if (code === 'MDH') return <ArrowDown size={14} className="text-[#006527]" />;
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl border border-[#becabb] shadow-xs p-6 h-full flex flex-col justify-between">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#006527] text-white flex items-center justify-center text-sm font-bold">3</span>
            <h2 className="font-semibold text-lg text-[#191c1b]">ภาพรวมรายจังหวัด</h2>
          </div>

          {/* Mini search box within the table panel */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ค้นหาจังหวัด..."
              className="bg-[#f2f4f2] border border-[#becabb] rounded-full pl-8 pr-4 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-[#188038] w-full sm:w-40 font-sans"
            />
            <Search size={12} className="absolute left-3 top-2 text-[#6f7a6d]" />
          </div>
        </div>

        {selectedProvince && (
          <div className="mb-4 text-xs flex justify-between items-center bg-[#188038]/10 text-[#006527] px-3 py-1.5 rounded-lg">
            <span>กำลังกรองข้อมูล: <strong>{provinces.find(p => p.code === selectedProvince)?.name}</strong></span>
            <button 
              onClick={() => onSelectProvince(null)}
              className="underline font-bold hover:text-black cursor-pointer"
            >
              ล้างตัวกรอง
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="text-xs font-semibold text-[#3f4a3e] border-b border-[#becabb] uppercase tracking-wider">
                <th className="pb-3 pr-2 font-semibold">จังหวัด</th>
                <th className="pb-3 text-center font-semibold">ตาย</th>
                <th className="pb-3 text-center font-semibold">สัตว์+</th>
                <th className="pb-3 text-center font-semibold">เสี่ยง</th>
                <th className="pb-3 text-center font-semibold">PEP%</th>
                <th className="pb-3 text-center font-semibold">สื่อสาร%</th>
              </tr>
            </thead>
            <tbody className="text-[#191c1b] divide-y divide-[#becabb]/30 font-mono text-xs">
              {filteredProvinces.map((prov) => {
                const isSelected = selectedProvince === prov.code;
                return (
                  <tr 
                    key={prov.code}
                    onClick={() => onSelectProvince(isSelected ? null : prov.code)}
                    className={`hover:bg-[#f2f4f2]/50 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#336ee7]/10 border-l-4 border-l-[#336ee7]' : ''
                    }`}
                  >
                    {/* Province badge/code & Full name */}
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-2">
                        <span className="bg-[#062E6F] text-white px-2 py-0.5 rounded text-[10px] font-bold">
                          {prov.code}
                        </span>
                        <span className="font-sans text-xs font-medium text-[#191c1b]">
                          {prov.name}
                        </span>
                      </div>
                    </td>

                    {/* Deaths */}
                    <td className="py-3 text-center font-bold text-[#D93025]">
                      {prov.deaths}
                    </td>

                    {/* Infected animals */}
                    <td className="py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="font-bold">{prov.infectedAnimals}</span>
                        <span className="h-2 w-2 rounded-full bg-[#F29900]" />
                      </div>
                    </td>

                    {/* High-risk contacts */}
                    <td className="py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <span className="font-bold">{prov.highRiskContacts}</span>
                        {getTrendIcon(prov.code, 'risk')}
                      </div>
                    </td>

                    {/* PEP Coverage */}
                    <td className="py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="font-bold">{prov.pepCoverage.toFixed(1)}%</span>
                        <span className={`h-2 w-2 rounded-full ${getStatusColor(prov.pepCoverage)}`} />
                      </div>
                    </td>

                    {/* Comms Reach */}
                    <td className="py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="font-bold">{prov.commsReach.toFixed(1)}%</span>
                        <span className={`h-2 w-2 rounded-full ${getStatusColor(prov.commsReach)}`} />
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProvinces.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#3f4a3e] font-sans text-xs">
                    ไม่พบข้อมูลจังหวัดตามที่ค้นหา
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#becabb]/20 text-[10px] text-[#3f4a3e] font-sans text-center">
        💡 คลิกที่แถวเพื่อกรองข้อมูลเฉพาะจังหวัดนั้นๆ บนหน้าแดชบอร์ด
      </div>
    </div>
  );
}
