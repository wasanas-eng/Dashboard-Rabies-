/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, Plus, Trash2, CheckCircle, AlertTriangle, Dog, UserX, Users, FileDown } from 'lucide-react';
import { Case } from '../types';

interface ReportViewProps {
  cases: Case[];
  onAddClick: () => void;
  onDeleteCase: (id: string) => void;
  onTogglePep: (id: string) => void;
  onToggleComms: (id: string) => void;
}

export default function ReportView({
  cases,
  onAddClick,
  onDeleteCase,
  onTogglePep,
  onToggleComms,
}: ReportViewProps) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterProvince, setFilterProvince] = useState<string>('all');

  const filteredCases = cases.filter((c) => {
    const matchesSearch = c.detail.toLowerCase().includes(search.toLowerCase()) || 
                          c.provinceName.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || c.type === filterType;
    const matchesProvince = filterProvince === 'all' || c.provinceCode === filterProvince;
    return matchesSearch && matchesType && matchesProvince;
  });

  const handleExportCSV = () => {
    const headers = [
      'รหัสกรณี (Case ID)',
      'วันที่ตรวจพบ (Detection Date)',
      'รหัสจังหวัด (Province Code)',
      'จังหวัด (Province Name)',
      'ประเภทภัย (Type)',
      'ชื่อประเภทภัย (Type Name)',
      'รายละเอียดเหตุการณ์ (Details)',
      'มาตรการ PEP (PEP Measures)',
      'มาตรการสื่อสาร (Communication Measures)'
    ];

    const escapeCsvValue = (val: any) => {
      if (val === null || val === undefined) return '';
      const stringVal = String(val);
      if (stringVal.includes(',') || stringVal.includes('"') || stringVal.includes('\n') || stringVal.includes('\r')) {
        return `"${stringVal.replace(/"/g, '""')}"`;
      }
      return stringVal;
    };

    const rows = filteredCases.map((c) => [
      c.id,
      c.date,
      c.provinceCode,
      c.provinceName,
      c.type,
      c.typeName,
      c.detail,
      c.pepCompleted ? 'ครบถ้วน (Completed)' : 'ยังไม่ครบถ้วน (Incomplete)',
      c.commsCompleted ? 'ครบถ้วน (Completed)' : 'ยังไม่ครบถ้วน (Incomplete)'
    ]);

    const csvContent = [
      headers.map(escapeCsvValue).join(','),
      ...rows.map(row => row.map(escapeCsvValue).join(','))
    ].join('\r\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Thai_Rabies_Case_Logs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'death':
        return <UserX className="text-[#D93025]" size={16} />;
      case 'infected_animal':
        return <Dog className="text-[#F29900]" size={16} />;
      case 'high_risk':
      default:
        return <Users className="text-[#0054cd]" size={16} />;
    }
  };

  const getProvinceBadgeClass = (code: string) => {
    switch (code) {
      case 'UB': return 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/20';
      case 'SSK': return 'bg-blue-500/10 text-blue-700 border border-blue-500/20';
      case 'ATG': return 'bg-purple-500/10 text-purple-700 border border-purple-500/20';
      case 'SIS': return 'bg-amber-500/10 text-amber-700 border border-amber-500/20';
      case 'MDH': return 'bg-red-500/10 text-red-700 border border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-[#006527]">บันทึกรายงานผู้สัมผัสและเฝ้าระวังโรค</h2>
          <p className="text-sm text-[#3f4a3e]">จัดการกรณีเหตุการณ์ การสัมผัสผู้ติดเชื้อสัตว์ และติดตามมาตรการในพื้นที่</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleExportCSV}
            disabled={filteredCases.length === 0}
            className="flex items-center justify-center gap-2 px-4 py-2.5 border border-[#becabb] hover:bg-[#f2f4f2] disabled:opacity-50 disabled:cursor-not-allowed text-[#3f4a3e] rounded-xl font-bold shadow-xs cursor-pointer transition-colors"
            title="ส่งออกบันทึกรายการตามตัวกรองปัจจุบันเป็นไฟล์ CSV"
          >
            <FileDown size={18} />
            <span>ส่งออก CSV ({filteredCases.length})</span>
          </button>
          <button
            onClick={onAddClick}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#006527] hover:bg-[#004d1e] text-white rounded-xl font-bold shadow-md cursor-pointer transition-colors"
          >
            <Plus size={18} />
            <span>บันทึกกรณีใหม่</span>
          </button>
        </div>
      </div>

      {/* Control Filters Panel */}
      <div className="bg-white p-5 rounded-2xl border border-[#becabb] shadow-xs flex flex-col md:flex-row gap-4 items-center">
        {/* Search */}
        <div className="relative w-full md:flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหารายละเอียดบันทึก, ชื่อจังหวัด..."
            className="w-full bg-[#f2f4f2] border border-[#becabb] rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#188038]"
          />
          <Search size={18} className="absolute left-3.5 top-3 text-[#6f7a6d]" />
        </div>

        {/* Filter Type */}
        <div className="w-full md:w-48">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full bg-[#f2f4f2] border border-[#becabb] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#188038]"
          >
            <option value="all">ทุกประเภทเหตุการณ์</option>
            <option value="high_risk">ผู้สัมผัสเสี่ยง</option>
            <option value="infected_animal">สัตว์ติดเชื้อ</option>
            <option value="death">ผู้เสียชีวิต</option>
          </select>
        </div>

        {/* Filter Province */}
        <div className="w-full md:w-48">
          <select
            value={filterProvince}
            onChange={(e) => setFilterProvince(e.target.value)}
            className="w-full bg-[#f2f4f2] border border-[#becabb] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#188038]"
          >
            <option value="all">ทุกจังหวัด</option>
            <option value="UB">อุบลราชธานี (UB)</option>
            <option value="SSK">ศรีสะเกษ (SSK)</option>
            <option value="ATG">อำนาจเจริญ (ATG)</option>
            <option value="SIS">ยโสธร (SIS)</option>
            <option value="MDH">มุกดาหาร (MDH)</option>
          </select>
        </div>
      </div>

      {/* Cases Table */}
      <div className="bg-white rounded-2xl border border-[#becabb] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#f2f4f2] border-b border-[#becabb] text-xs font-semibold text-[#3f4a3e] uppercase">
                <th className="py-3 px-5">รหัสกรณี</th>
                <th className="py-3 px-4">วันที่ตรวจพบ</th>
                <th className="py-3 px-4">จังหวัด</th>
                <th className="py-3 px-4">ประเภท</th>
                <th className="py-3 px-4">รายละเอียดเหตุการณ์</th>
                <th className="py-3 px-4 text-center">มาตรการ PEP</th>
                <th className="py-3 px-4 text-center">มาตรการสื่อสาร</th>
                <th className="py-3 px-4 text-center">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#becabb]/30 text-[#191c1b]">
              {filteredCases.map((c) => (
                <tr key={c.id} className="hover:bg-[#f8faf8]/60 transition-colors">
                  <td className="py-4 px-5 font-mono text-xs font-bold text-[#3f4a3e]">{c.id}</td>
                  <td className="py-4 px-4 font-mono text-xs">{c.date}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold ${getProvinceBadgeClass(c.provinceCode)}`}>
                      {c.provinceName}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5 font-bold text-xs">
                      {getTypeIcon(c.type)}
                      <span>{c.typeName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 max-w-xs md:max-w-md text-xs leading-relaxed text-[#3f4a3e]">
                    {c.detail}
                  </td>
                  {/* PEP completed toggle */}
                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => onTogglePep(c.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                        c.pepCompleted 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      <CheckCircle size={12} className={c.pepCompleted ? 'text-emerald-500' : 'text-red-400'} />
                      <span>{c.pepCompleted ? 'ครบ' : 'ไม่ครบ'}</span>
                    </button>
                  </td>
                  {/* Comms completed toggle */}
                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => onToggleComms(c.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                        c.commsCompleted 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      <CheckCircle size={12} className={c.commsCompleted ? 'text-emerald-500' : 'text-red-400'} />
                      <span>{c.commsCompleted ? 'ครบ' : 'ไม่ครบ'}</span>
                    </button>
                  </td>
                  {/* Delete button */}
                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => onDeleteCase(c.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-full cursor-pointer transition-colors"
                      title="ลบบันทึก"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredCases.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-[#3f4a3e] font-sans text-sm">
                    ไม่พบบันทึกข้อมูลตามตัวกรองที่กำหนด
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-[#E8F0FE]/30 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
        <AlertTriangle className="text-blue-600 shrink-0 mt-0.5" size={18} />
        <div className="text-xs text-[#062E6F] space-y-1">
          <p className="font-bold">ระบบตรวจสอบความสอดคล้องข้อมูล (Data Coherence System)</p>
          <p>
            การคลิกที่ปุ่มสถานะมาตรการ <strong>'ครบ/ไม่ครบ'</strong> จะเปลี่ยนผลรวมอัตราส่วนความสำเร็จและอัปเดตค่าเปอร์เซ็นต์ Coverage ของจังหวัดบนแดชบอร์ดทันที ช่วยให้สามารถจำลองหรือทดสอบการเฝ้าระวังตอบสนองโรคในสถานการณ์จริงได้
          </p>
        </div>
      </div>
    </div>
  );
}
