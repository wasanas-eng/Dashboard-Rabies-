/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Map, MapPin, AlertCircle, ShieldAlert, CheckCircle2, Info } from 'lucide-react';
import { ProvinceStat } from '../types';

interface MapAnalysisViewProps {
  provinces: ProvinceStat[];
  selectedProvince: string | null;
  onSelectProvince: (code: string | null) => void;
}

export default function MapAnalysisView({ provinces, selectedProvince, onSelectProvince }: MapAnalysisViewProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'high' | 'medium' | 'surveillance'>('all');

  const getRiskLabel = (level: string) => {
    switch (level) {
      case 'high': return { text: 'เสี่ยงสูง (High Risk)', color: 'text-[#D93025] bg-[#D93025]/10', dot: 'bg-[#D93025]' };
      case 'medium': return { text: 'ปานกลาง (Medium Risk)', color: 'text-[#F29900] bg-[#F29900]/10', dot: 'bg-[#F29900]' };
      case 'surveillance':
      default:
        return { text: 'เฝ้าระวัง (Surveillance)', color: 'text-[#006527] bg-[#188038]/10', dot: 'bg-[#006527]' };
    }
  };

  const filteredProvinces = provinces.filter(p => {
    if (activeTab === 'all') return true;
    return p.riskLevel === activeTab;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-headline font-bold text-[#006527]">แผนที่และความเสี่ยงเชิงภูมิศาสตร์</h2>
        <p className="text-sm text-[#3f4a3e]">วิเคราะห์วิถีแพร่กระจาย อัตราการฉีดวัคซีน และการประเมินระดับพื้นที่เฝ้าระวังภัยพิษสุนัขบ้า</p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Map with markers (takes 7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#becabb] shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-base text-[#191c1b] flex items-center gap-2">
              <Map size={18} className="text-[#006527]" />
              <span>ภาพแผนที่ระบาดวิทยา เขตสุขภาพที่ 10</span>
            </h3>
            
            <div className="text-[10px] bg-[#f2f4f2] text-[#3f4a3e] px-2.5 py-1 rounded-full font-bold">
              พิกัดอ้างอิง GIS-MOPH
            </div>
          </div>

          {/* Map canvas */}
          <div className="relative bg-[#E8F0FE]/30 rounded-xl aspect-square md:aspect-auto md:h-96 flex items-center justify-center overflow-hidden border border-[#becabb]/30">
            <img 
              className="max-h-full max-w-full object-contain p-4 select-none"
              alt="Thai Rabies district 10 choropleth map"
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDL9Ocbx1y6W_9t456Xj0neHeLCqLDwF_BKHxlDDj10w4P4Ga9xttxHIeD2rKzRC4gp_t9ka2N5duodAKAQBdq9qB39PIKi-HLJwNcYr2qejnb1GbpvHTQsXIMjBIL5h0rfy80o1NCAN21B7EPYhxA2Mf5uUXDTr5wvo2Ln7SBH1SAfXtP4SwYK5KFNktRhjQgkP_aNvTj2D9lSYJSVt2YNYuheG6Klzfkn_UBDT6t0phFsFynvWoef"
            />

            {/* Pulsing Hotspots */}
            {[
              { code: 'MDH', top: '25%', left: '42%', level: 'high' },
              { code: 'SIS', top: '55%', left: '35%', level: 'high' },
              { code: 'ATG', top: '42%', left: '55%', level: 'medium' },
              { code: 'SSK', top: '75%', left: '25%', level: 'medium' },
              { code: 'UB', top: '65%', left: '62%', level: 'surveillance' },
            ].map((spot) => {
              const isSelected = selectedProvince === spot.code;
              const risk = getRiskLabel(spot.level);
              return (
                <button
                  key={spot.code}
                  onClick={() => onSelectProvince(isSelected ? null : spot.code)}
                  style={{ top: spot.top, left: spot.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
                >
                  {/* Pulse Effect */}
                  <span className="absolute inline-flex h-6 w-6 rounded-full opacity-75 animate-ping bg-blue-400 -top-1" />
                  
                  <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-md transition-all ${
                    isSelected 
                      ? 'bg-blue-900 text-white ring-4 ring-offset-2 ring-blue-500 scale-110 z-20' 
                      : 'bg-white text-black hover:scale-105 border border-[#becabb]'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${risk.dot}`} />
                    <span>{spot.code}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 text-xs text-[#3f4a3e] flex items-center justify-between border-t border-[#becabb]/20 pt-4">
            <span className="flex items-center gap-1.5"><Info size={14} /> แตะวงกลมชื่อจังหวัดเพื่อดูการรายงานในส่วนข้อมูลด้านขวา</span>
            {selectedProvince && (
              <button 
                onClick={() => onSelectProvince(null)}
                className="font-bold text-[#006527] underline"
              >
                ล้างจังหวัดที่เลือก
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Information / Priority List (takes 5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Level Filter Tabs */}
          <div className="bg-white p-2 rounded-xl border border-[#becabb] shadow-xs flex">
            {[
              { id: 'all', label: 'ทั้งหมด' },
              { id: 'high', label: 'เสี่ยงสูง' },
              { id: 'medium', label: 'ปานกลาง' },
              { id: 'surveillance', label: 'เฝ้าระวัง' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-[#006527] text-white' 
                    : 'text-[#3f4a3e] hover:bg-[#f2f4f2]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Province Risk Detail List */}
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
            {filteredProvinces.map((prov) => {
              const isSelected = selectedProvince === prov.code;
              const risk = getRiskLabel(prov.riskLevel);
              return (
                <div
                  key={prov.code}
                  onClick={() => onSelectProvince(isSelected ? null : prov.code)}
                  className={`bg-white p-5 rounded-xl border transition-all cursor-pointer ${
                    isSelected 
                      ? 'border-[#336ee7] shadow-md ring-1 ring-[#336ee7]' 
                      : 'border-[#becabb] hover:border-black/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#062E6F] text-white px-2 py-0.5 rounded text-[10px] font-bold">
                        {prov.code}
                      </span>
                      <h4 className="font-bold text-sm text-[#191c1b]">{prov.name}</h4>
                    </div>
                    
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${risk.color}`}>
                      {risk.text}
                    </span>
                  </div>

                  {/* Quick stats inside list */}
                  <div className="grid grid-cols-3 gap-2 text-center text-xs bg-[#f2f4f2] p-3 rounded-lg border border-[#becabb]/20">
                    <div>
                      <p className="text-[10px] text-[#3f4a3e]">สัตว์ติดเชื้อ</p>
                      <p className="font-bold text-sm text-[#F29900] mt-0.5">{prov.infectedAnimals} ตัว</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#3f4a3e]">สัมผัสเสี่ยง</p>
                      <p className="font-bold text-sm text-[#0054cd] mt-0.5">{prov.highRiskContacts} ราย</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#3f4a3e]">วัคซีน PEP</p>
                      <p className="font-bold text-sm text-[#006527] mt-0.5">{prov.pepCoverage.toFixed(1)}%</p>
                    </div>
                  </div>

                  {/* Warning detail if high risk */}
                  {prov.riskLevel === 'high' && (
                    <div className="mt-3 flex gap-2 items-start text-[11px] text-[#D93025] bg-[#D93025]/5 p-2.5 rounded-lg">
                      <AlertCircle size={14} className="shrink-0 mt-0.5" />
                      <p className="font-medium">ต้องการมาตรการเร่งรัดติดตาม: แจ้งพบการติดเชื้อในสัตว์สูง และอัตราฉีดวัคซีนต่ำกว่าเกณฑ์เป้าหมาย 90%</p>
                    </div>
                  )}

                  {prov.riskLevel === 'surveillance' && (
                    <div className="mt-3 flex gap-2 items-start text-[11px] text-[#006527] bg-[#188038]/5 p-2.5 rounded-lg">
                      <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                      <p className="font-medium">ระบบเฝ้าระวังเป็นระบบปกติ: ประชากรรับบริการรวดเร็ว และมีการรายงาน One Health ครบถ้วนตามมาตรฐาน</p>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredProvinces.length === 0 && (
              <div className="text-center py-12 text-[#3f4a3e] bg-white border border-[#becabb] rounded-xl text-xs">
                ไม่มีจังหวัดในหมวดความเสี่ยงนี้
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
