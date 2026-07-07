/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { 
  Download, 
  Search, 
  Menu,
  X,
  Bell,
  HeartPulse,
  Activity,
  AlertTriangle,
  FileDown,
  Printer,
  ChevronDown,
  RefreshCw
} from 'lucide-react';

import { collection, onSnapshot, doc, setDoc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';

import { Case, ProvinceStat } from './types';
import { INITIAL_PROVINCES, INITIAL_TRENDS, INITIAL_CASES } from './data';

// Components
import Sidebar from './components/Sidebar';
import AddNewCaseModal from './components/AddNewCaseModal';
import KPIs from './components/KPIs';
import MeasuresCard from './components/MeasuresCard';
import ProvincialTable from './components/ProvincialTable';
import RiskMapCard from './components/RiskMapCard';
import TrendChartCard from './components/TrendChartCard';
import TargetedAlerts from './components/TargetedAlerts';
import RecommendationsCard from './components/RecommendationsCard';

// Auxiliary views
import ReportView from './components/ReportView';
import MapAnalysisView from './components/MapAnalysisView';
import ProvincialDataView from './components/ProvincialDataView';
import PepTrackingView from './components/PepTrackingView';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [provinces, setProvinces] = useState<ProvinceStat[]>(INITIAL_PROVINCES);
  const [cases, setCases] = useState<Case[]>(INITIAL_CASES);
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Notification states
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'พบรายงานสุนัขสงสัยบ้า ต.ลุมพุก ยโสธร', time: '5 นาทีที่แล้ว', unread: true },
    { id: 2, text: 'อัตราการฉีดวัคซีน PEP มุกดาหาร ต่ำกว่าเป้าหมาย', time: '1 ชั่วโมงที่แล้ว', unread: true },
  ]);
  const [showNotificationList, setShowNotificationList] = useState(false);
  const [showReportDropdown, setShowReportDropdown] = useState<boolean>(false);

  // Trigger PDF print of the Dashboard
  const handlePrintPDF = () => {
    setShowReportDropdown(false);
    setCurrentView('dashboard');
    // Allow a tick to reflow layout to dashboard
    setTimeout(() => {
      window.print();
    }, 200);
  };

  // Download printable report simulation
  const handleDownloadReport = () => {
    const reportText = `
========================================
รายงานสถานการณ์โรคพิษสุนัขบ้า - เขตสุขภาพที่ 10
วันที่รายงาน: 8 กรกฎาคม 2569
========================================
สถิติภาพรวม:
- ผู้เสียชีวิต: ${totalKPIs.deaths} ราย
- สัตว์ติดเชื้อสะสม: ${totalKPIs.infected} ตัว
- ผู้สัมผัสเสี่ยงสะสม: ${totalKPIs.highRisk} ราย
- ความครอบคลุมการฉีดวัคซีน PEP: ${totalKPIs.pepRate.toFixed(1)}%
- ความครอบคลุมการสื่อสาร 5 ช่องทาง: ${totalKPIs.commsRate.toFixed(1)}%

รายละเอียดรายจังหวัด:
${provinces.map(p => `- ${p.name} (${p.code}): ติดเชื้อ ${p.infectedAnimals} ตัว, สัมผัสเสี่ยง ${p.highRiskContacts} ราย, PEP ${p.pepCoverage.toFixed(1)}%`).join('\n')}

มาตรการรับมือ:
- แจ้งเหตุภายใน 1 วัน: ${measure1Average.toFixed(1)}% (เป้าหมาย >= 90%)
- ตอบสนองภายใน 2 วัน: ${measure2Average.toFixed(1)}% (เป้าหมาย >= 90%)
- ประสาน One Health: ${measure3Average.toFixed(1)}% (เป้าหมาย >= 90%)
========================================
    `.trim();

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rabies_Surveillance_Report_${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Helper to calculate summary totals dynamically based on selectedProvince filter
  const totalKPIs = useMemo(() => {
    if (selectedProvince) {
      const p = provinces.find(prov => prov.code === selectedProvince);
      if (p) {
        return {
          deaths: p.deaths,
          infected: p.infectedAnimals,
          highRisk: p.highRiskContacts,
          pepRate: p.pepCoverage,
          commsRate: p.commsReach
        };
      }
    }

    // Default: Total district level
    const deaths = provinces.reduce((sum, p) => sum + p.deaths, 0);
    const infected = provinces.reduce((sum, p) => sum + p.infectedAnimals, 0);
    const highRisk = provinces.reduce((sum, p) => sum + p.highRiskContacts, 0);
    
    // Weighted averages
    const totalWeights = provinces.reduce((sum, p) => sum + p.highRiskContacts, 0) || 1;
    const pepRate = provinces.reduce((sum, p) => sum + (p.pepCoverage * p.highRiskContacts), 0) / totalWeights;
    const commsRate = provinces.reduce((sum, p) => sum + (p.commsReach * p.highRiskContacts), 0) / totalWeights;

    return { deaths, infected, highRisk, pepRate, commsRate };
  }, [provinces, selectedProvince]);

  // Measures averages
  const measure1Average = useMemo(() => provinces.reduce((sum, p) => sum + p.measure1, 0) / provinces.length, [provinces]);
  const measure2Average = useMemo(() => provinces.reduce((sum, p) => sum + p.measure2, 0) / provinces.length, [provinces]);
  const measure3Average = useMemo(() => provinces.reduce((sum, p) => sum + p.measure3, 0) / provinces.length, [provinces]);

  // Dynamically update trends chart based on live stats
  const dynamicTrends = useMemo(() => {
    // We adjust the final month (ก.ค. 69) based on live changes to infected/pepRate
    return INITIAL_TRENDS.map(t => {
      if (t.month === 'ก.ค. 69') {
        return {
          ...t,
          deaths: totalKPIs.deaths,
          infectedAnimals: totalKPIs.infected,
          pepCoverage: totalKPIs.pepRate
        };
      }
      return t;
    });
  }, [totalKPIs]);

  // Recalculate provincial stats based on full logs list
  const recalculateProvincialStats = (currentCases: Case[]) => {
    setProvinces(prevProvinces => {
      return prevProvinces.map(p => {
        const provinceCases = currentCases.filter(c => c.provinceCode === p.code);
        
        const deaths = provinceCases.filter(c => c.type === 'death').length;
        const infectedAnimals = provinceCases.filter(c => c.type === 'infected_animal').length + 2; // maintain baseline
        const highRiskContacts = provinceCases.filter(c => c.type === 'high_risk').length + 25; // maintain baseline

        const highRiskList = provinceCases.filter(c => c.type === 'high_risk');
        let pepCoverage = p.pepCoverage;
        let commsReach = p.commsReach;

        if (highRiskList.length > 0) {
          const completedPep = highRiskList.filter(c => c.pepCompleted).length;
          pepCoverage = (completedPep / highRiskList.length) * 100;

          const completedComms = highRiskList.filter(c => c.commsCompleted).length;
          commsReach = (completedComms / highRiskList.length) * 100;
        }

        return {
          ...p,
          deaths,
          infectedAnimals,
          highRiskContacts,
          pepCoverage,
          commsReach
        };
      });
    });
  };

  // Automatically sync/recalculate provincial stats on mount based on initial cases list
  useEffect(() => {
    // Connect to real-time updates from Firebase Firestore
    const casesCol = collection(db, 'cases');
    const unsubscribe = onSnapshot(casesCol, (snapshot) => {
      if (snapshot.empty) {
        // If Firestore is empty, seed it with INITIAL_CASES
        INITIAL_CASES.forEach(async (c) => {
          try {
            await setDoc(doc(db, 'cases', c.id), c);
          } catch (e) {
            console.error("Error seeding initial case: ", e);
          }
        });
      } else {
        const fetchedCases: Case[] = [];
        snapshot.forEach((docSnap) => {
          fetchedCases.push(docSnap.data() as Case);
        });
        // Sort cases descending by date/id so that newest reports appear first
        fetchedCases.sort((a, b) => b.id.localeCompare(a.id));
        setCases(fetchedCases);
        recalculateProvincialStats(fetchedCases);
      }
    });

    return () => unsubscribe();
  }, []);

  // Action handlers
  const handleSaveCase = async (newCaseData: Omit<Case, 'id'>) => {
    // Generate unique ID based on length and timestamp to ensure freshness
    const newId = `CASE-${String(cases.length + 1).padStart(3, '0')}-${Date.now().toString().slice(-4)}`;
    const newCaseObj: Case = { id: newId, ...newCaseData };
    
    try {
      await setDoc(doc(db, 'cases', newId), newCaseObj);
      
      // Push dynamic alert notification
      setNotifications(prev => [
        {
          id: Date.now(),
          text: `เคสใหม่ (${newCaseData.typeName}): ${newCaseData.provinceName} - ${newCaseData.detail.slice(0, 30)}...`,
          time: 'เมื่อสักครู่',
          unread: true
        },
        ...prev
      ]);
    } catch (error) {
      console.error("Error saving case to Firestore: ", error);
    }
  };

  const handleDeleteCase = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'cases', id));
    } catch (error) {
      console.error("Error deleting case from Firestore: ", error);
    }
  };

  const handleTogglePep = async (id: string) => {
    const target = cases.find(c => c.id === id);
    if (target) {
      try {
        await updateDoc(doc(db, 'cases', id), {
          pepCompleted: !target.pepCompleted
        });
      } catch (error) {
        console.error("Error updating PEP status: ", error);
      }
    }
  };

  const handleToggleComms = async (id: string) => {
    const target = cases.find(c => c.id === id);
    if (target) {
      try {
        await updateDoc(doc(db, 'cases', id), {
          commsCompleted: !target.commsCompleted
        });
      } catch (error) {
        console.error("Error updating Comms status: ", error);
      }
    }
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  return (
    <div className="min-h-screen bg-[#f8faf8] font-sans selection:bg-[#188038]/20 selection:text-[#006527]">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        currentView={currentView} 
        onViewChange={(view) => {
          setCurrentView(view);
          setMobileMenuOpen(false);
        }} 
        onAddNewCase={() => setIsModalOpen(true)} 
      />

      {/* Main Content Wrapper */}
      <main className="md:ml-72 min-h-screen pb-16 md:pb-0">
        
        {/* Top App Header bar */}
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md flex justify-between items-center w-full px-6 md:px-8 h-20 border-b border-[#becabb] shadow-xs">
          <div className="flex items-center gap-4">
            {/* Hamburger for mobile */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#3f4a3e] hover:bg-[#edeeec] rounded-lg cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex items-center gap-2">
              <Activity className="text-[#006527] hidden sm:block" size={24} />
              <h1 className="font-headline font-bold text-sm sm:text-base md:text-lg text-[#006527] tracking-tight">
                Dashboard สถานการณ์โรคพิษสุนัขบ้า
              </h1>
            </div>

            {/* View indicators on header */}
            <nav className="hidden lg:flex gap-6 text-xs font-semibold pl-4 border-l border-[#becabb]">
              <button 
                onClick={() => setCurrentView('dashboard')}
                className={`transition-colors cursor-pointer ${currentView === 'dashboard' ? 'text-[#006527] border-b-2 border-[#006527] pb-1' : 'text-[#3f4a3e] hover:text-[#006527]'}`}
              >
                Time Period
              </button>
              <button 
                onClick={() => setCurrentView('map')}
                className={`transition-colors cursor-pointer ${currentView === 'map' ? 'text-[#006527] border-b-2 border-[#006527] pb-1' : 'text-[#3f4a3e] hover:text-[#006527]'}`}
              >
                Region
              </button>
              <button 
                onClick={() => setCurrentView('pep')}
                className={`transition-colors cursor-pointer ${currentView === 'pep' ? 'text-[#006527] border-b-2 border-[#006527] pb-1' : 'text-[#3f4a3e] hover:text-[#006527]'}`}
              >
                Risk Level
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Global Search box */}
            <div className="relative hidden md:block">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาข้อมูล..." 
                className="bg-[#f2f4f2] border border-[#becabb] rounded-full px-5 py-2 w-48 lg:w-64 text-xs focus:outline-none focus:ring-2 focus:ring-[#188038]"
              />
              <Search size={14} className="absolute right-4 top-2.5 text-[#6f7a6d]" />
            </div>

            {/* Export and Print Action Dropdown */}
            <div className="relative no-print">
              <button 
                onClick={() => setShowReportDropdown(!showReportDropdown)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#becabb] hover:bg-[#188038]/10 text-[#006527] text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
              >
                <FileDown size={14} />
                <span>รายงาน / Export</span>
                <ChevronDown size={12} className={`transition-transform duration-200 ${showReportDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showReportDropdown && (
                <>
                  {/* Overlay background to dismiss */}
                  <div className="fixed inset-0 z-40" onClick={() => setShowReportDropdown(false)} />
                  
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl border border-[#becabb] shadow-xl z-50 p-1.5 divide-y divide-[#becabb]/20 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="py-1">
                      <button
                        onClick={handlePrintPDF}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-semibold text-[#191c1b] hover:bg-[#188038]/10 rounded-lg transition-colors cursor-pointer"
                      >
                        <Printer size={15} className="text-[#006527]" />
                        <div>
                          <p className="font-bold">พิมพ์/บันทึก PDF แดชบอร์ด</p>
                          <p className="text-[10px] text-[#3f4a3e] font-normal">จัดรูปหน้ากระดาษ A4 สำหรับนำเสนอในที่ประชุม</p>
                        </div>
                      </button>
                    </div>
                    <div className="py-1">
                      <button
                        onClick={() => {
                          recalculateProvincialStats(cases);
                          setShowReportDropdown(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-semibold text-[#191c1b] hover:bg-[#188038]/10 rounded-lg transition-colors cursor-pointer"
                      >
                        <RefreshCw size={15} className="text-[#006527]" />
                        <div>
                          <p className="font-bold text-[#006527]">รีเซ็ตและซิงค์สถิติแดชบอร์ด</p>
                          <p className="text-[10px] text-[#3f4a3e] font-normal">คำนวณตัวเลขใหม่ตามกรณีรายงานทั้งหมด</p>
                        </div>
                      </button>
                    </div>
                    <div className="py-1">
                      <button
                        onClick={() => {
                          setShowReportDropdown(false);
                          handleDownloadReport();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-semibold text-[#191c1b] hover:bg-[#e7e9e7]/50 rounded-lg transition-colors cursor-pointer"
                      >
                        <FileDown size={15} className="text-[#3f4a3e]" />
                        <div>
                          <p className="font-bold text-[#3f4a3e]">ดาวน์โหลดรายงานข้อมูล (.txt)</p>
                          <p className="text-[10px] text-[#6f7a6d] font-normal font-sans">สรุปตัวเลขสถิติสถานการณ์แบบข้อความ</p>
                        </div>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Notifications Button */}
            <div className="relative">
              <button 
                onClick={() => setShowNotificationList(!showNotificationList)}
                className="p-2 text-[#3f4a3e] hover:bg-[#edeeec] rounded-full transition-colors relative cursor-pointer"
              >
                <Bell size={20} />
                {notifications.some(n => n.unread) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#D93025] rounded-full ring-2 ring-white" />
                )}
              </button>

              {/* Notification Dropdown list */}
              {showNotificationList && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl border border-[#becabb] shadow-xl z-50 p-4 space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-[#becabb]/30">
                    <span className="font-bold text-xs text-[#191c1b]">การแจ้งเตือนพิกัดเสี่ยง</span>
                    <button 
                      onClick={markAllNotificationsRead}
                      className="text-[10px] text-[#006527] hover:underline"
                    >
                      อ่านทั้งหมด
                    </button>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {notifications.map(n => (
                      <div key={n.id} className={`p-2 rounded-lg text-[11px] leading-relaxed ${n.unread ? 'bg-amber-50 border-l-4 border-[#F29900]' : 'bg-[#f2f4f2]'}`}>
                        <p className="font-semibold text-black">{n.text}</p>
                        <span className="text-[9px] text-[#3f4a3e] block mt-1">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar */}
            <div className="w-9 h-9 rounded-full bg-[#e7e9e7] border border-[#becabb] flex items-center justify-center overflow-hidden">
              <img 
                className="w-full h-full object-cover" 
                alt="Doctor Profile" 
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR4EZomUOz-J-otNcLDD0S2g5atzEo_EjzUyfI1UsrVy3mZyJ1ocEmZK2vxptWcmf4ZmlHuLuLZo0lE1iRgG2XSTZcJX3BMNdeh_JWlouJD6YvENskkqgkFuMFmsieUh4rf-zrS87T9_wTLu3JXLsdjyABw0juMEuAa7xkf0ZSXKAXJMbfPwOQ_8e0uZ3XCw0qImj3jBuVGeEtG7SuBQ1TGyNeaYlWXUblkLfFZ_W3QC-VaKUZCa2k" 
              />
            </div>
          </div>
        </header>

        {/* Mobile menu panel overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-45 bg-black/50" onClick={() => setMobileMenuOpen(false)}>
            <div 
              className="bg-[#edeeec] w-64 h-full p-6 flex flex-col space-y-6" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#006527] text-sm">เฝ้าระวังพิษสุนัขบ้า</span>
                <button onClick={() => setMobileMenuOpen(false)}><X size={20} /></button>
              </div>

              <div className="space-y-2">
                {[
                  { id: 'dashboard', label: 'Dashboard' },
                  { id: 'map', label: 'Map Analysis' },
                  { id: 'provinces', label: 'Provincial Data' },
                  { id: 'pep', label: 'PEP Tracking' },
                  { id: 'reports', label: 'Reports & logs' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      currentView === item.id ? 'bg-[#336ee7] text-white' : 'text-[#3f4a3e] hover:bg-[#e1e3e1]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsModalOpen(true);
                }}
                className="py-3 bg-[#006527] text-white rounded-lg font-bold text-center text-xs"
              >
                + Add New Case
              </button>
            </div>
          </div>
        )}

        {/* Render Active View Container */}
        <div className="max-w-[1440px] mx-auto p-4 md:p-8">
          
          {/* Print Only Title and Health District Info */}
          <div className="print-only border-b-2 border-[#006527] pb-5 mb-8">
            <div className="flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-bold font-headline text-[#006527] tracking-tight">
                  รายงานสถานการณ์และระบบเฝ้าระวังโรคพิษสุนัขบ้า เขตสุขภาพที่ 10
                </h1>
                <p className="text-sm text-[#3f4a3e] mt-1.5 font-medium font-sans">
                  กรมควบคุมโรค กระทรวงสาธารณสุข - เครือข่าย One Health 3 ประสาน (คน สัตว์ สิ่งแวดล้อม)
                </p>
              </div>
              <div className="text-right text-xs text-[#3f4a3e] font-sans">
                <p className="font-bold">วันที่ออกเอกสาร: {new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="text-[11px] text-[#6f7a6d] mt-1">แหล่งข้อมูลอ้างอิง: Thai Rabies Net Surveillance System</p>
              </div>
            </div>
          </div>
          
          {currentView === 'dashboard' && (
            <div className="space-y-8">
              
              {/* SECTION 1: KPIs status row */}
              <section className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#006527] text-white flex items-center justify-center text-sm font-bold">1</span>
                    <h2 className="font-semibold text-lg text-[#191c1b]">สถานการณ์ : เกิดอะไรขึ้น</h2>
                  </div>
                  <span className="text-[11px] font-semibold text-[#3f4a3e] bg-[#e7e9e7] px-3 py-1 rounded-full italic">
                    ข้อมูล ณ วันที่ 8 กรกฎาคม 2569
                  </span>
                </div>

                <KPIs 
                  deaths={totalKPIs.deaths}
                  infected={totalKPIs.infected}
                  highRisk={totalKPIs.highRisk}
                  pepRate={totalKPIs.pepRate}
                  commsRate={totalKPIs.commsRate}
                />
              </section>

              {/* SECTION 2 & 3: Measures & Tables Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Measures circle progress (7 cols) */}
                <div className="lg:col-span-7">
                  <MeasuresCard 
                    measure1={measure1Average}
                    measure2={measure2Average}
                    measure3={measure3Average}
                    onViewDetails={() => setCurrentView('provinces')}
                  />
                </div>

                {/* Province Table list (5 cols) */}
                <div className="lg:col-span-5">
                  <ProvincialTable 
                    provinces={provinces}
                    selectedProvince={selectedProvince}
                    onSelectProvince={setSelectedProvince}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                  />
                </div>

              </div>

              {/* SECTION 4 & 5: Risk Map & Trends Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Risk Choropleth Map (4 cols) */}
                <div className="lg:col-span-4">
                  <RiskMapCard 
                    selectedProvince={selectedProvince}
                    onSelectProvince={setSelectedProvince}
                  />
                </div>

                {/* Trend line charts (8 cols) */}
                <div className="lg:col-span-8">
                  <TrendChartCard data={dynamicTrends} />
                </div>

              </div>

              {/* SECTION 6 & Policy: Action Alerts & Policies Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Targeted action list (6 cols) */}
                <div className="lg:col-span-6">
                  <TargetedAlerts 
                    selectedProvince={selectedProvince}
                    onSelectProvince={setSelectedProvince}
                  />
                </div>

                {/* Recommendations policies (6 cols) */}
                <div className="lg:col-span-6">
                  <RecommendationsCard />
                </div>

              </div>

            </div>
          )}

          {/* Map Analysis View */}
          {currentView === 'map' && (
            <MapAnalysisView 
              provinces={provinces} 
              selectedProvince={selectedProvince} 
              onSelectProvince={setSelectedProvince} 
            />
          )}

          {/* Provincial Comparisons View */}
          {currentView === 'provinces' && (
            <ProvincialDataView provinces={provinces} />
          )}

          {/* PEP vaccination Tracking & Guidelines View */}
          {currentView === 'pep' && (
            <PepTrackingView provinces={provinces} />
          )}

          {/* Case logs & report view */}
          {currentView === 'reports' && (
            <ReportView 
              cases={cases}
              onAddClick={() => setIsModalOpen(true)}
              onDeleteCase={handleDeleteCase}
              onTogglePep={handleTogglePep}
              onToggleComms={handleToggleComms}
            />
          )}

          {/* Simple Settings / Support placeholder panels */}
          {(currentView === 'settings' || currentView === 'support') && (
            <div className="bg-white p-8 rounded-2xl border border-[#becabb] max-w-xl mx-auto text-center space-y-4">
              <AlertTriangle className="text-[#006527] mx-auto" size={48} />
              <h3 className="text-lg font-bold text-black uppercase">
                {currentView === 'settings' ? 'System Settings' : 'Support Help Center'}
              </h3>
              <p className="text-xs text-[#3f4a3e] leading-relaxed">
                {currentView === 'settings' 
                  ? 'แผงควบคุมระบบคีย์ API, สิทธิ์พิกัดแผนที่เขตสุขภาพ และความปลอดภัยข้อมูลผู้เข้าใช้ระดับส่วนบุคคล ได้รับการจัดการในแผงควบคุมหลักของ AI Studio Settings'
                  : 'หากพบข้อสงสัยเพิ่มเติมหรือปัญหาการรายงานข้อมูลเชิงประสาน One Health กรุณาติดต่อหน่วยระบาดวิทยา กรมควบคุมโรค หรืออีเมลผู้ดูแลระบบระเบียบรักษาความปลอดภัย.'}
              </p>
              <button 
                onClick={() => setCurrentView('dashboard')}
                className="px-4 py-2 bg-[#006527] text-white rounded-lg text-xs font-bold"
              >
                กลับหน้าหลัก แดชบอร์ด
              </button>
            </div>
          )}

        </div>

        {/* Footer */}
        <footer className="w-full py-8 px-6 md:px-8 bg-white border-t border-[#becabb] flex flex-col md:flex-row justify-between items-center gap-4 mt-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-bold text-base text-[#191c1b] tracking-wide">Thai Rabies Net</span>
            <p className="text-xs text-[#3f4a3e] mt-1 font-sans">
              © 2024 Department of Disease Control. Data Source: Thai Rabies Net Surveillance System.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-xs text-[#3f4a3e]">
            <a className="hover:text-[#006527] transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-[#006527] transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-[#006527] transition-colors" href="#">API Documentation</a>
          </div>
          
          <div className="text-xs text-[#3f4a3e] italic">
            อัปเดตล่าสุด : 8 กรกฎาคม 2569 เวลา 10:00 น.
          </div>
        </footer>

        {/* Mobile bottom persistent tab navigations */}
        <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-[#becabb] flex justify-around p-3.5 z-45 shadow-lg">
          {[
            { id: 'dashboard', label: 'Home', icon: 'dashboard' },
            { id: 'map', label: 'Map', icon: 'map' },
            { id: 'reports', label: 'Reports', icon: 'description' },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setCurrentView(tab.id)}
              className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                currentView === tab.id ? 'text-[#006527]' : 'text-[#3f4a3e]'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
              <span className="text-[10px] font-bold font-sans">{tab.label}</span>
            </button>
          ))}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex flex-col items-center gap-1 text-[#006527]"
          >
            <span className="material-symbols-outlined text-[20px]">add_circle</span>
            <span className="text-[10px] font-bold font-sans">Add Case</span>
          </button>
        </div>

      </main>

      {/* Add New Case dialog modal */}
      <AddNewCaseModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCase}
      />

    </div>
  );
}
