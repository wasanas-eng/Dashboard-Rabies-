/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserMinus, Dog, Users, Shield, Radio, CheckCircle2, TrendingUp, TrendingDown } from 'lucide-react';

interface KPIsProps {
  deaths: number;
  infected: number;
  highRisk: number;
  pepRate: number;
  commsRate: number;
}

export default function KPIs({ deaths, infected, highRisk, pepRate, commsRate }: KPIsProps) {
  const cards = [
    {
      title: 'ผู้เสียชีวิต',
      value: deaths,
      unit: 'ราย',
      icon: UserMinus,
      iconColor: 'text-[#ba1a1a] bg-[#ffdad6]',
      valueColor: 'text-[#D93025]',
      meta: {
        text: 'สะสมปี 2569: 0 ราย',
        trend: 'normal',
        trendText: 'ปกติ',
      },
    },
    {
      title: 'สัตว์ติดเชื้อ',
      value: infected,
      unit: 'ตัว',
      icon: Dog,
      iconColor: 'text-[#F29900] bg-[#F29900]/10',
      valueColor: 'text-[#F29900]',
      meta: {
        text: `สะสมปี 2569: ${90 + infected} ตัว`, // dynamic mock cumulative base
        trend: 'up',
        trendText: '+3 ตัว',
      },
    },
    {
      title: 'ผู้สัมผัสเสี่ยง',
      value: highRisk,
      unit: 'ราย',
      icon: Users,
      iconColor: 'text-[#0054cd] bg-[#0054cd]/10',
      valueColor: 'text-[#0054cd]',
      meta: {
        text: `สะสมปี 2569: ${1000 + highRisk} ราย`, // dynamic mock cumulative base
        trend: 'down',
        trendText: '-15 ราย',
      },
    },
    {
      title: 'PEP ครบตามแนวทาง',
      value: `${pepRate.toFixed(1)}%`,
      unit: 'Coverage',
      icon: Shield,
      iconColor: 'text-[#006527] bg-[#188038]/10',
      valueColor: 'text-[#006527]',
      meta: {
        text: 'Target: >90%',
        trend: pepRate >= 90 ? 'up' : 'down',
        trendText: `${pepRate >= 90 ? '+' : ''}${(pepRate - 87.4).toFixed(2)}%`, // realistic trend
      },
    },
    {
      title: 'สื่อสารครบ 5 ช่องทาง',
      value: `${commsRate.toFixed(1)}%`,
      unit: 'Reach',
      icon: Radio,
      iconColor: 'text-[#062E6F] bg-[#062E6F]/10',
      valueColor: 'text-[#062E6F]',
      meta: {
        text: 'Target: >85%',
        trend: commsRate >= 85 ? 'up' : 'down',
        trendText: `${commsRate >= 85 ? '+' : ''}${(commsRate - 79.2).toFixed(2)}%`, // realistic trend
      },
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div 
            key={i} 
            className="bg-white p-6 rounded-2xl border border-[#becabb] shadow-xs flex flex-col items-center text-center hover:shadow-md transition-shadow duration-300"
          >
            {/* Icon Bubble */}
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${card.iconColor}`}>
              <Icon size={24} />
            </div>

            {/* Title */}
            <span className="text-xs font-semibold text-[#3f4a3e] uppercase tracking-wider mb-1">
              {card.title}
            </span>

            {/* Value */}
            <div className={`text-4xl font-headline font-bold ${card.valueColor} my-1`}>
              {card.value}
            </div>

            {/* Unit */}
            <span className="text-sm font-semibold text-[#191c1b]">
              {card.unit}
            </span>

            {/* Divider */}
            <div className="mt-4 pt-4 border-t border-[#becabb]/40 w-full flex justify-between items-center text-xs text-[#3f4a3e]">
              <span>{card.meta.text}</span>
              {card.meta.trend === 'normal' && (
                <span className="text-[#006527] flex items-center font-bold">
                  <CheckCircle2 size={12} className="mr-1" />
                  {card.meta.trendText}
                </span>
              )}
              {card.meta.trend === 'up' && (
                <span className="text-[#D93025] flex items-center font-bold">
                  <TrendingUp size={12} className="mr-1" />
                  {card.meta.trendText}
                </span>
              )}
              {card.meta.trend === 'down' && (
                <span className="text-[#006527] flex items-center font-bold">
                  <TrendingDown size={12} className="mr-1" />
                  {card.meta.trendText}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
