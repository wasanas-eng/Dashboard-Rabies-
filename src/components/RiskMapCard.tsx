/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin } from 'lucide-react';

interface RiskMapCardProps {
  selectedProvince: string | null;
  onSelectProvince: (code: string | null) => void;
}

export default function RiskMapCard({ selectedProvince, onSelectProvince }: RiskMapCardProps) {
  const mapHotspots = [
    { code: 'MDH', name: 'มุกดาหาร', top: '25%', left: '42%', color: 'bg-[#D93025]' },
    { code: 'SIS', name: 'ยโสธร', top: '55%', left: '35%', color: 'bg-[#D93025]' },
    { code: 'ATG', name: 'อำนาจเจริญ', top: '42%', left: '55%', color: 'bg-[#F29900]' },
    { code: 'SSK', name: 'ศรีสะเกษ', top: '75%', left: '25%', color: 'bg-[#F29900]' },
    { code: 'UB', name: 'อุบลราชธานี', top: '65%', left: '62%', color: 'bg-[#006527]' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#becabb] shadow-xs p-6 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="w-8 h-8 rounded-full bg-[#006527] text-white flex items-center justify-center text-sm font-bold">4</span>
          <h2 className="font-semibold text-lg text-[#191c1b]">แผนที่ความเสี่ยงรายจังหวัด</h2>
        </div>

        <div className="relative flex items-center justify-center bg-[#E8F0FE]/30 rounded-xl overflow-hidden aspect-square md:aspect-auto md:h-72 border border-[#becabb]/30">
          {/* Choropleth image from AIDA public assets */}
          <img 
            className="max-h-full max-w-full object-contain p-2 select-none opacity-90"
            alt="Thai Rabies district 10 choropleth map"
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDL9Ocbx1y6W_9t456Xj0neHeLCqLDwF_BKHxlDDj10w4P4Ga9xttxHIeD2rKzRC4gp_t9ka2N5duodAKAQBdq9qB39PIKi-HLJwNcYr2qejnb1GbpvHTQsXIMjBIL5h0rfy80o1NCAN21B7EPYhxA2Mf5uUXDTr5wvo2Ln7SBH1SAfXtP4SwYK5KFNktRhjQgkP_aNvTj2D9lSYJSVt2YNYuheG6Klzfkn_UBDT6t0phFsFynvWoef"
          />

          {/* Interactive hotspot nodes overlaying the map */}
          {mapHotspots.map((spot) => {
            const isSelected = selectedProvince === spot.code;
            return (
              <button
                key={spot.code}
                onClick={() => onSelectProvince(isSelected ? null : spot.code)}
                style={{ top: spot.top, left: spot.left }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold shadow-md transition-all cursor-pointer ${
                  isSelected 
                    ? 'ring-4 ring-offset-2 ring-blue-500 scale-110 z-20 bg-blue-900 text-white' 
                    : 'bg-white/90 backdrop-blur-xs hover:scale-105 hover:bg-white text-black border border-[#becabb]/50'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${spot.color}`} />
                <span>{spot.code}</span>
              </button>
            );
          })}

          {/* Map floating Legend overlay */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs p-3 rounded-lg border border-[#becabb] text-[10px] font-bold space-y-1 shadow-sm select-none">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#D93025]" />
              <span>เสี่ยงสูง (MDH, SIS)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F29900]" />
              <span>ปานกลาง (ATG, SSK)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#006527]" />
              <span>เฝ้าระวัง (UB)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-[10px] text-[#3f4a3e] mt-4 flex items-center gap-1.5 justify-center">
        <MapPin size={12} className="text-[#006527]" />
        <span>เขตสุขภาพที่ 10 (อุบลราชธานี, ศรีสะเกษ, อำนาจเจริญ, ยโสธร, มุกดาหาร)</span>
      </div>
    </div>
  );
}
