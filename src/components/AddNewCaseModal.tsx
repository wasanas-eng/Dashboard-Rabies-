/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, ShieldAlert } from 'lucide-react';
import { Case } from '../types';

interface AddNewCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newCase: Omit<Case, 'id'>) => void;
}

const PROVINCES = [
  { code: 'UB', name: 'อุบลราชธานี' },
  { code: 'SSK', name: 'ศรีสะเกษ' },
  { code: 'ATG', name: 'อำนาจเจริญ' },
  { code: 'SIS', name: 'ยโสธร' },
  { code: 'MDH', name: 'มุกดาหาร' },
] as const;

export default function AddNewCaseModal({ isOpen, onClose, onSave }: AddNewCaseModalProps) {
  const [provinceCode, setProvinceCode] = useState<'UB' | 'SSK' | 'ATG' | 'SIS' | 'MDH'>('UB');
  const [type, setType] = useState<'high_risk' | 'infected_animal' | 'death'>('high_risk');
  const [detail, setDetail] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [pepCompleted, setPepCompleted] = useState(true);
  const [commsCompleted, setCommsCompleted] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detail.trim()) return;

    const selectedProvince = PROVINCES.find(p => p.code === provinceCode);
    const provinceName = selectedProvince ? selectedProvince.name : '';

    let typeName = 'ผู้สัมผัสเสี่ยง';
    if (type === 'infected_animal') typeName = 'สัตว์ติดเชื้อ';
    if (type === 'death') typeName = 'ผู้เสียชีวิต';

    onSave({
      provinceCode,
      provinceName,
      type,
      typeName,
      detail,
      date,
      pepCompleted,
      commsCompleted,
    });

    // Reset fields
    setDetail('');
    setPepCompleted(true);
    setCommsCompleted(true);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white w-full max-w-lg rounded-2xl border border-[#becabb] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-[#006527] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <ShieldAlert size={22} className="text-[#d3ffd2]" />
            <h3 className="font-headline font-bold text-lg">เพิ่มบันทึกข้อมูลกรณีใหม่</h3>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          
          {/* Province */}
          <div>
            <label className="block text-xs font-semibold text-[#3f4a3e] uppercase tracking-wider mb-1">
              จังหวัดที่ตรวจพบ
            </label>
            <select
              value={provinceCode}
              onChange={(e) => setProvinceCode(e.target.value as any)}
              className="w-full bg-[#f2f4f2] border border-[#becabb] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#188038] font-sans"
            >
              {PROVINCES.map(p => (
                <option key={p.code} value={p.code}>{p.name} ({p.code})</option>
              ))}
            </select>
          </div>

          {/* Case Type */}
          <div>
            <label className="block text-xs font-semibold text-[#3f4a3e] uppercase tracking-wider mb-1">
              ประเภทกรณีเหตุการณ์
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'high_risk', label: 'ผู้สัมผัสเสี่ยง', color: 'border-blue-500 text-blue-700 bg-blue-50' },
                { id: 'infected_animal', label: 'สัตว์ติดเชื้อ', color: 'border-amber-500 text-amber-700 bg-amber-50' },
                { id: 'death', label: 'ผู้เสียชีวิต', color: 'border-red-500 text-red-700 bg-red-50' },
              ].map((item) => {
                const isActive = type === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setType(item.id as any)}
                    className={`px-3 py-2.5 text-xs font-semibold rounded-lg border-2 transition-all cursor-pointer ${
                      isActive 
                        ? item.color
                        : 'border-[#becabb] hover:bg-[#f2f4f2] text-[#3f4a3e]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-semibold text-[#3f4a3e] uppercase tracking-wider mb-1">
              วันที่ตรวจพบ
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full bg-[#f2f4f2] border border-[#becabb] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#188038]"
            />
          </div>

          {/* Details */}
          <div>
            <label className="block text-xs font-semibold text-[#3f4a3e] uppercase tracking-wider mb-1">
              รายละเอียดและพิกัดเหตุการณ์
            </label>
            <textarea
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="เช่น ตรวจสอบพบสุนัขบ้าจรจัด ต.ในเมือง อ.เมือง..."
              required
              rows={3}
              className="w-full bg-[#f2f4f2] border border-[#becabb] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#188038]"
            />
          </div>

          {/* Measures checklist */}
          <div className="bg-[#f2f4f2] p-4 rounded-xl space-y-3 border border-[#becabb]/50">
            <h4 className="text-xs font-bold text-[#191c1b] tracking-wide">
              การปฏิบัติตามมาตรการตอบสนองขั้นต้น
            </h4>
            
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={pepCompleted}
                onChange={(e) => setPepCompleted(e.target.checked)}
                className="w-4 h-4 text-[#006527] bg-white border-[#becabb] rounded-sm focus:ring-[#188038]"
              />
              <span className="text-xs text-[#3f4a3e]">
                ผู้สัมผัสเข้ารับวัคซีนเซรุ่มครบตามแนวทาง (PEP Coverage)
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={commsCompleted}
                onChange={(e) => setCommsCompleted(e.target.checked)}
                className="w-4 h-4 text-[#006527] bg-white border-[#becabb] rounded-sm focus:ring-[#188038]"
              />
              <span className="text-xs text-[#3f4a3e]">
                ดำเนินการประชาสัมพันธ์สื่อสารความเสี่ยงในชุมชนครบ 5 ช่องทางหลัก
              </span>
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-sm font-bold border border-[#outline] hover:bg-[#f2f4f2] text-[#3f4a3e] rounded-lg cursor-pointer transition-colors"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              disabled={!detail.trim()}
              className="flex-1 py-2.5 text-sm font-bold bg-[#006527] hover:bg-[#004d1e] text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              บันทึกข้อมูล
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
