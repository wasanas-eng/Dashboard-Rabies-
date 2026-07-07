/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProvinceStat, MonthlyTrend, Case } from './types';

export const INITIAL_PROVINCES: ProvinceStat[] = [
  {
    code: 'UB',
    name: 'อุบลราชธานี',
    deaths: 0,
    infectedAnimals: 2,
    highRiskContacts: 42,
    pepCoverage: 92.6,
    commsReach: 90.2,
    measure1: 96.6,
    measure2: 91.2,
    measure3: 97.6,
    riskLevel: 'surveillance'
  },
  {
    code: 'SSK',
    name: 'ศรีสะเกษ',
    deaths: 0,
    infectedAnimals: 3,
    highRiskContacts: 38,
    pepCoverage: 82.1,
    commsReach: 75.4,
    measure1: 94.2,
    measure2: 83.5,
    measure3: 95.8,
    riskLevel: 'medium'
  },
  {
    code: 'ATG',
    name: 'อำนาจเจริญ',
    deaths: 0,
    infectedAnimals: 2,
    highRiskContacts: 31,
    pepCoverage: 89.1,
    commsReach: 82.6,
    measure1: 95.5,
    measure2: 87.0,
    measure3: 96.2,
    riskLevel: 'medium'
  },
  {
    code: 'SIS',
    name: 'ยโสธร', // SIS is coded in District 10 (e.g., Yasothon/SIS - sometimes represented as SIS)
    deaths: 0,
    infectedAnimals: 4,
    highRiskContacts: 66,
    pepCoverage: 69.8,
    commsReach: 68.9,
    measure1: 88.4,
    measure2: 64.5,
    measure3: 89.1,
    riskLevel: 'high'
  },
  {
    code: 'MDH',
    name: 'มุกดาหาร',
    deaths: 0,
    infectedAnimals: 3,
    highRiskContacts: 28,
    pepCoverage: 58.6,
    commsReach: 55.1,
    measure1: 85.0,
    measure2: 52.3,
    measure3: 84.6,
    riskLevel: 'high'
  }
];

export const INITIAL_TRENDS: MonthlyTrend[] = [
  { month: 'ม.ค. 69', deaths: 0, infectedAnimals: 8, pepCoverage: 86.5 },
  { month: 'ก.พ. 69', deaths: 0, infectedAnimals: 11, pepCoverage: 87.8 },
  { month: 'มี.ค. 69', deaths: 0, infectedAnimals: 15, pepCoverage: 89.2 },
  { month: 'เม.ย. 69', deaths: 0, infectedAnimals: 18, pepCoverage: 88.9 },
  { month: 'พ.ค. 69', deaths: 0, infectedAnimals: 14, pepCoverage: 90.6 },
  { month: 'มิ.ย. 69', deaths: 0, infectedAnimals: 12, pepCoverage: 91.2 },
  { month: 'ก.ค. 69', deaths: 0, infectedAnimals: 14, pepCoverage: 90.6 }
];

export const INITIAL_CASES: Case[] = [
  {
    id: 'CASE-001',
    provinceCode: 'SIS',
    provinceName: 'ยโสธร',
    type: 'infected_animal',
    typeName: 'สัตว์ติดเชื้อ',
    detail: 'พบสุนัขจรจัดเพศผู้ แสดงอาการก้าวร้าว น้ำลายไหลย้อย ตรวจพบเชื้อบวกบริเวณ ต.ลุมพุก อ.คำเขื่อนแก้ว',
    date: '2026-06-20',
    pepCompleted: false,
    commsCompleted: true
  },
  {
    id: 'CASE-002',
    provinceCode: 'SIS',
    provinceName: 'ยโสธร',
    type: 'high_risk',
    typeName: 'ผู้สัมผัสเสี่ยง',
    detail: 'ผู้สัมผัสเสี่ยงสูง 5 ราย โดนสุนัขบ้ากัดขณะพยายามจับ ได้ส่งเข้ารับวัคซีนเซรุ่มแล้ว แต่ต้องเฝ้าระวังติดตามเข็มถัดไป',
    date: '2026-06-22',
    pepCompleted: false,
    commsCompleted: false
  },
  {
    id: 'CASE-003',
    provinceCode: 'MDH',
    provinceName: 'มุกดาหาร',
    type: 'infected_animal',
    typeName: 'สัตว์ติดเชื้อ',
    detail: 'ผลตรวจแล็บสุนัขมีเจ้าของ ต.ดงเย็น อ.เมืองมุกดาหาร ยืนยันติดเชื้อพิษสุนัขบ้า เสียชีวิตแล้ว',
    date: '2026-06-25',
    pepCompleted: true,
    commsCompleted: false
  },
  {
    id: 'CASE-004',
    provinceCode: 'MDH',
    provinceName: 'มุกดาหาร',
    type: 'high_risk',
    typeName: 'ผู้สัมผัสเสี่ยง',
    detail: 'เด็กอายุ 8 ขวบถูกสุนัขกัดบริเวณน่องขวาขณะเล่นหน้าบ้าน เข้ารับการรักษาช้ากว่า 48 ชั่วโมง เนื่องจากผู้ปกครองขาดความรู้',
    date: '2026-06-28',
    pepCompleted: false,
    commsCompleted: true
  },
  {
    id: 'CASE-005',
    provinceCode: 'UB',
    provinceName: 'อุบลราชธานี',
    type: 'infected_animal',
    typeName: 'สัตว์ติดเชื้อ',
    detail: 'พบแมวบ้านมีอาการชักเกร็ง ตรวจพบเชื้อบวกที่ ต.ขามใหญ่ อ.เมืองอุบลราชธานี มีการกักบริเวณสัตว์สัมผัสร่วมบ้านทั้งหมด',
    date: '2026-07-01',
    pepCompleted: true,
    commsCompleted: true
  },
  {
    id: 'CASE-006',
    provinceCode: 'SSK',
    provinceName: 'ศรีสะเกษ',
    type: 'infected_animal',
    typeName: 'สัตว์ติดเชื้อ',
    detail: 'พบสุนัขจรจัดหัวใจวายเสียชีวิต ตรวจหัวสุนัขพบเชื้อพิษสุนัขบ้า ต.โพธิ์ อ.เมืองศรีสะเกษ เจ้าหน้าที่ลงพื้นที่ปูพรมฉีดวัคซีนรอบจุดเกิดเหตุ',
    date: '2026-07-05',
    pepCompleted: true,
    commsCompleted: true
  },
  {
    id: 'CASE-007',
    provinceCode: 'ATG',
    provinceName: 'อำนาจเจริญ',
    type: 'infected_animal',
    typeName: 'สัตว์ติดเชื้อ',
    detail: 'โคกระบือของเกษตรกร 1 ตัวแสดงอาการซึม ดุร้าย ตรวจยืนยันเชื้อบวก คาดว่าถูกสุนัขบ้ากัดในทุ่งนา ต.โนนหนามแท่ง อ.เมือง',
    date: '2026-07-08',
    pepCompleted: true,
    commsCompleted: true
  }
];

export const POLICY_RECOMMENDATIONS = [
  'เร่งรัดการแจ้งเหตุภายใน 1 วันให้ครอบคลุมทุกเหตุการณ์ โดยเฉพาะพื้นที่เสี่ยงสูง',
  'ติดตามการสอบสวนโรคและให้ PEP ให้ครบถ้วนทุกรายภายใน 2 วัน หลังสัมผัสโรค',
  'เพิ่มการประสาน One Health ในระดับพื้นที่อย่างต่อเนื่อง ระหว่างสาธารณสุขและปศุสัตว์',
  'สนับสนุนวัคซีนและวัสดุอุปกรณ์ในพื้นที่เสี่ยงให้พร้อมใช้งานตลอด 24 ชั่วโมง',
  'ขับเคลื่อนการสื่อสารความเสี่ยงให้ครอบคลุม 5 ช่องทางหลักในระดับหมู่บ้าน'
];
