/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight } from 'lucide-react';

interface MeasuresCardProps {
  measure1: number;
  measure2: number;
  measure3: number;
  onViewDetails: () => void;
}

interface ProgressCircleProps {
  percentage: number;
  label: string;
  sublabel: string;
  subtext: string;
  numText: string;
  colorClass: string;
  strokeColor: string;
  statusText: string;
  statusBg: string;
}

function ProgressCircle({ 
  percentage, 
  label, 
  sublabel, 
  subtext, 
  numText, 
  colorClass, 
  strokeColor,
  statusText,
  statusBg
}: ProgressCircleProps) {
  // SVG Arc calculation
  const radius = 50;
  const strokeWidth = 8;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center relative px-2">
      {/* Circle Ring Container */}
      <div className="w-32 h-32 rounded-full flex items-center justify-center mb-4 relative">
        <svg height="128" width="128" className="transform -rotate-90">
          {/* Background circle */}
          <circle
            stroke="#edeeec"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx="64"
            cy="64"
          />
          {/* Progress circle */}
          <circle
            stroke={strokeColor}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx="64"
            cy="64"
          />
        </svg>
        
        {/* Inside Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-xl font-headline font-bold ${colorClass}`}>{percentage.toFixed(1)}%</span>
        </div>
        
        {/* Floating status label at the bottom */}
        <div className={`absolute -bottom-2 ${statusBg} text-white text-[10px] px-2 py-0.5 rounded-full font-bold`}>
          {statusText}
        </div>
      </div>

      <h3 className="text-sm font-bold text-[#191c1b] mb-0.5">{label}</h3>
      <p className="text-xs text-[#3f4a3e]">{sublabel}</p>
      <span className="mt-2 text-[11px] text-[#3f4a3e] font-mono">{numText}</span>
    </div>
  );
}

export default function MeasuresCard({ measure1, measure2, measure3, onViewDetails }: MeasuresCardProps) {
  const getStatus = (val: number) => {
    if (val >= 90) return { text: 'ผ่านเกณฑ์', bg: 'bg-[#006527]', color: 'text-[#006527]', hex: '#006527' };
    if (val >= 70) return { text: 'ต้องเร่งรัด', bg: 'bg-[#F29900]', color: 'text-[#F29900]', hex: '#F29900' };
    return { text: 'ปรับปรุง', bg: 'bg-[#D93025]', color: 'text-[#D93025]', hex: '#D93025' };
  };

  const status1 = getStatus(measure1);
  const status2 = getStatus(measure2);
  const status3 = getStatus(measure3);

  return (
    <div className="bg-white rounded-2xl border border-[#becabb] shadow-xs p-6 overflow-hidden h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#006527] text-white flex items-center justify-center text-sm font-bold">2</span>
            <h2 className="font-semibold text-lg text-[#191c1b]">การปฏิบัติตามมาตรการตอบสนองเหตุการณ์</h2>
          </div>
          <button 
            onClick={onViewDetails}
            className="text-[#006527] text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer"
          >
            ดูรายละเอียดรายจังหวัด <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start relative pb-4">
          
          {/* Measure 1 */}
          <ProgressCircle
            percentage={measure1}
            label="มาตรการที่ 1"
            sublabel="แจ้งเหตุภายใน 1 วัน"
            subtext="แจ้งเหตุภายใน 1 วัน"
            numText="(1,062/1,100 เหตุการณ์)"
            colorClass={status1.color}
            strokeColor={status1.hex}
            statusText={status1.text}
            statusBg={status1.bg}
          />

          {/* Connector Arrow 1 */}
          <div className="hidden md:flex absolute left-[31%] top-[48px] text-[#becabb] items-center justify-center pointer-events-none">
            <ArrowRight size={24} />
          </div>

          {/* Measure 2 */}
          <ProgressCircle
            percentage={measure2}
            label="มาตรการที่ 2"
            sublabel="ตอบสนองภายใน 2 วัน"
            subtext="ตอบสนองภายใน 2 วัน"
            numText="(941/1,100 เหตุการณ์)"
            colorClass={status2.color}
            strokeColor={status2.hex}
            statusText={status2.text}
            statusBg={status2.bg}
          />

          {/* Connector Arrow 2 */}
          <div className="hidden md:flex absolute left-[64%] top-[48px] text-[#becabb] items-center justify-center pointer-events-none">
            <ArrowRight size={24} />
          </div>

          {/* Measure 3 */}
          <ProgressCircle
            percentage={measure3}
            label="มาตรการที่ 3"
            sublabel="ประสาน One Health"
            subtext="ประสาน One Health"
            numText="(1,074/1,100 เหตุการณ์)"
            colorClass={status3.color}
            strokeColor={status3.hex}
            statusText={status3.text}
            statusBg={status3.bg}
          />
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 pt-6 border-t border-[#becabb]/40 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[11px] font-semibold text-[#3f4a3e]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#006527]" />
          <span>ผ่าน (≥ 90%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#F29900]" />
          <span>ต้องเร่งรัด (70-89%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#D93025]" />
          <span>ปรับปรุง (&lt; 70%)</span>
        </div>
      </div>
    </div>
  );
}
