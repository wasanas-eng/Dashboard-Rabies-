/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2 } from 'lucide-react';
import { POLICY_RECOMMENDATIONS } from '../data';

export default function RecommendationsCard() {
  return (
    <div className="bg-white rounded-2xl border border-[#becabb] shadow-xs p-6 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <span className="w-8 h-8 rounded-full bg-[#006527] text-white flex items-center justify-center text-sm font-bold">6</span>
          <h2 className="font-semibold text-lg text-[#191c1b]">ข้อเสนอแนะเชิงนโยบาย</h2>
        </div>

        <ul className="space-y-4">
          {POLICY_RECOMMENDATIONS.map((rec, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-[#006527] shrink-0 mt-0.5 fill-[#188038]/10" />
              <span className="text-sm text-[#191c1b] leading-relaxed font-sans font-medium">
                {rec}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-[10px] text-[#3f4a3e] mt-6 text-center font-sans border-t border-[#becabb]/20 pt-4">
        📋 ข้อเสนอแนะจากการประชุมคณะกรรมการควบคุมโรคติดต่อ เขตสุขภาพที่ 10
      </div>
    </div>
  );
}
