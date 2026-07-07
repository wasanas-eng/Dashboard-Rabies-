/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Syringe, ShieldCheck, AlertCircle, Info, RefreshCw } from 'lucide-react';
import { ProvinceStat } from '../types';

interface PepTrackingViewProps {
  provinces: ProvinceStat[];
}

export default function PepTrackingView({ provinces }: PepTrackingViewProps) {
  const inventoryData = [
    { hospital: 'รพ.มหาราชนครราชสีมา (รพ.สต.เครือข่าย)', stock: 'ปกติ (250 โดส)', status: 'normal', color: 'text-emerald-700 bg-emerald-50' },
    { hospital: 'รพ.สรรพสิทธิประสงค์ อุบลราชธานี', stock: 'ปกติ (580 โดส)', status: 'normal', color: 'text-emerald-700 bg-emerald-50' },
    { hospital: 'รพ.ศรีสะเกษ', stock: 'เฝ้าระวัง (95 โดส)', status: 'warning', color: 'text-amber-700 bg-amber-50' },
    { hospital: 'รพ.อำนาจเจริญ', stock: 'ปกติ (120 โดส)', status: 'normal', color: 'text-emerald-700 bg-emerald-50' },
    { hospital: 'รพ.ยโสธร', stock: 'ต่ำกว่าระดับสำรอง (28 โดส)', status: 'critical', color: 'text-red-700 bg-red-50' },
    { hospital: 'รพ.มุกดาหาร', stock: 'ต่ำกว่าระดับสำรอง (15 โดส)', status: 'critical', color: 'text-red-700 bg-red-50' },
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-headline font-bold text-[#006527]">ระบบติดตามผู้รับบริการวัคซีนและเวชภัณฑ์ (PEP)</h2>
        <p className="text-sm text-[#3f4a3e]">ติดตามยอดผู้สัมผัสโรคพิษสุนัขบ้าที่ได้ฉีดวัคซีนและเซรุ่มครบตามระยะเวลาที่กำหนด พร้อมระบบจัดการเวชภัณฑ์</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* PEP Coverage Summary per Province (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-[#becabb] shadow-xs">
          <h3 className="font-semibold text-base text-[#191c1b] mb-4 flex items-center gap-2">
            <Syringe size={18} className="text-[#006527]" />
            <span>สัดส่วนความครอบคลุมการฉีดวัคซีน PEP (Coverage Target &gt; 90%)</span>
          </h3>

          <div className="space-y-4 mt-6">
            {provinces.map(p => (
              <div key={p.code} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-[#191c1b]">
                  <span>{p.name} ({p.code})</span>
                  <span>{p.pepCoverage.toFixed(1)}%</span>
                </div>
                
                {/* Custom Progress bar */}
                <div className="w-full bg-[#f2f4f2] h-2.5 rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${p.pepCoverage}%` }}
                    className={`h-full rounded-full transition-all duration-500 ${
                      p.pepCoverage >= 90 ? 'bg-[#006527]' : p.pepCoverage >= 70 ? 'bg-[#F29900]' : 'bg-[#D93025]'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vaccine Stock Inventory Tracking (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-[#becabb] shadow-xs">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-base text-[#191c1b] flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#006527]" />
              <span>สถานะสำรองวัคซีนและเซรุ่ม (RIG/ERIG) ในพื้นที่</span>
            </h3>
            <button className="text-xs text-[#3f4a3e] hover:text-black flex items-center gap-1">
              <RefreshCw size={12} /> รีเฟรชคลัง
            </button>
          </div>

          <div className="divide-y divide-[#becabb]/30">
            {inventoryData.map((inv, i) => (
              <div key={i} className="py-3 flex justify-between items-center text-xs">
                <span className="font-medium text-[#191c1b]">{inv.hospital}</span>
                <span className={`px-2.5 py-1 rounded-full font-bold ${inv.color}`}>
                  {inv.stock}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Guidelines Accordion */}
      <div className="bg-white p-6 rounded-2xl border border-[#becabb] shadow-xs">
        <h3 className="font-semibold text-base text-[#191c1b] mb-4 flex items-center gap-2">
          <Info size={18} className="text-[#006527]" />
          <span>แนวทางการฉีดวัคซีนและเซรุ่มเมื่อถูกสัตว์กัด (PEP Guidelines)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs mt-4">
          <div className="bg-[#f2f4f2] p-4 rounded-xl border border-[#becabb]/30">
            <h4 className="font-bold text-[#D93025] mb-2">ระดับสัมผัสที่ 1 (Category I)</h4>
            <p className="text-[#3f4a3e] leading-relaxed">
              การถูกต้องสัตว์ สัมผัสน้ำลายหรือสิ่งคัดหลั่งของสัตว์ โดยผิวหนังปกติไม่มีรอยแผล
              <br /><strong>แนวทางปฏิบัติ:</strong> ไม่ต้องฉีดวัคซีน ทำความสะอาดผิวหนังปกติ
            </p>
          </div>

          <div className="bg-[#f2f4f2] p-4 rounded-xl border border-[#becabb]/30">
            <h4 className="font-bold text-[#F29900] mb-2">ระดับสัมผัสที่ 2 (Category II)</h4>
            <p className="text-[#3f4a3e] leading-relaxed">
              ถูกสัตว์งับเป็นรอยถลอก รอยช้ำ เลือดซิบๆ หรือเลียบริเวณแผลเปิดที่มีอยู่ก่อนหน้า
              <br /><strong>แนวทางปฏิบัติ:</strong> ล้างแผลทันทีด้วยสบู่และน้ำยาฆ่าเชื้อ และฉีดวัคซีนเข็มแรก (ID/IM) ทันที
            </p>
          </div>

          <div className="bg-[#f2f4f2] p-4 rounded-xl border border-[#becabb]/30">
            <h4 className="font-bold text-[#ba1a1a] mb-2">ระดับสัมผัสที่ 3 (Category III)</h4>
            <p className="text-[#3f4a3e] leading-relaxed">
              ถูกกัดหรือข่วนมีแผลฉีกขาดชัดเจน มีเลือดออก หรือแผลสัมผัสลึก รวมถึงการโดนสารคัดหลั่งของสัตว์ค้างคาวสัมผัสเยื่อบุ
              <br /><strong>แนวทางปฏิบัติ:</strong> ล้างแผลอย่างรวดเร็ว ทำความสะอาดอย่างลึกซึ้ง และจำเป็นต้องฉีดทั้งวัคซีนร่วมกับเซรุ่ม (RIG/ERIG) บริเวณรอบบาดแผลทุกจุด
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
