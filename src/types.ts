/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Case {
  id: string;
  provinceCode: 'UB' | 'SSK' | 'ATG' | 'SIS' | 'MDH';
  provinceName: string;
  type: 'death' | 'infected_animal' | 'high_risk';
  typeName: string;
  detail: string;
  date: string; // YYYY-MM-DD
  pepCompleted: boolean;
  commsCompleted: boolean;
}

export interface ProvinceStat {
  code: 'UB' | 'SSK' | 'ATG' | 'SIS' | 'MDH';
  name: string;
  deaths: number;
  infectedAnimals: number;
  highRiskContacts: number;
  pepCoverage: number; // percentage
  commsReach: number; // percentage
  measure1: number; // percentage of cases reporting within 1 day
  measure2: number; // percentage of cases responding within 2 days
  measure3: number; // percentage of cases coordinating One Health
  riskLevel: 'high' | 'medium' | 'surveillance';
}

export interface MonthlyTrend {
  month: string; // e.g. "ม.ค. 69"
  deaths: number;
  infectedAnimals: number;
  pepCoverage: number;
}
