/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertTriangle, ChevronRight } from 'lucide-react';

interface TargetedAlertsProps {
  selectedProvince: string | null;
  onSelectProvince: (code: string | null) => void;
}

export default function TargetedAlerts({ selectedProvince, onSelectProvince }: TargetedAlertsProps) {
  const alerts = [
    {
      code: 'SIS',
      name: 'SIS / ยโสธร',
      title: 'มาตรการที่ 2 : ต่ำกว่าเกณฑ์',
      description: 'การสอบสวนล่าช้า / ติดตามผู้สัมผัสไม่ครบถ้วนในพื้นที่มีความเสี่ยงสูง',
    },
    {
      code: 'MDH',
      name: 'MDH / มุกดาหาร',
      title: 'PEP ครบตามแนวทาง : ต่ำกว่าเกณฑ์',
      description: 'เข้าถึงบริการได้ช้า / ขาดแคลนวัคซีนสำรองในบางโรงพยาบาลส่งเสริมสุขภาพตำบล',
    },
  ];

  // Filter alerts based on selection if a selected province exists
  const filteredAlerts = selectedProvince 
    ? alerts.filter(a => a.code === selectedProvince)
    : alerts;

  return (
    <div className="bg-white rounded-2xl border border-[#becabb] shadow-xs p-6 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <AlertTriangle className="text-[#D93025]" size={28} />
          <h2 className="font-semibold text-lg text-[#191c1b]">จังหวัดที่ต้องเร่งรัดติดตาม</h2>
        </div>

        <div className="space-y-4">
          {filteredAlerts.map((alert, i) => (
            <div 
              key={i} 
              onClick={() => onSelectProvince(alert.code)}
              className="flex gap-4 p-4 rounded-xl bg-[#ba1a1a]/5 border border-[#ba1a1a]/10 hover:border-[#ba1a1a]/30 hover:bg-[#ba1a1a]/10 transition-all items-start cursor-pointer group"
            >
              {/* Province badge */}
              <div className="bg-[#062E6F] text-white px-3 py-1 rounded font-bold text-xs font-mono">
                {alert.code}
              </div>
              
              <div className="flex-grow">
                <h4 className="text-sm font-bold text-[#D93025]">{alert.title}</h4>
                <p className="text-xs text-[#3f4a3e] mt-1 font-sans">{alert.description}</p>
              </div>

              <button className="p-1 rounded-full text-[#6f7a6d] group-hover:text-black group-hover:bg-white/50 transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          ))}

          {filteredAlerts.length === 0 && (
            <div className="py-12 text-center text-[#3f4a3e] text-xs">
              💚 จังหวัดที่เลือกมีการดำเนินงานและสถานการณ์อยู่ในเกณฑ์มาตรฐานปกติ
            </div>
          )}
        </div>
      </div>

      <div className="text-[10px] text-[#3f4a3e] mt-4 text-center font-sans">
        ⚠️ ข้อมูลวิเคราะห์ความเสี่ยงรายวัน ตรวจสอบซ้ำโดยกลุ่มระบาดวิทยา
      </div>
    </div>
  );
}
