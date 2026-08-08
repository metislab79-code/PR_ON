/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PRACTICE_CARDS } from "../constants";
import * as Icons from "lucide-react";
import { motion } from "motion/react";

interface Step4PracticeSelectionProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function Step4PracticeSelection({ selectedId, onSelect }: Step4PracticeSelectionProps) {
  return (
    <div className="max-w-4xl mx-auto py-4">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-primary leading-tight">어떤 홍보를 도와드릴까요?</h2>
        <p className="text-gray-500 mt-1">실습하고 싶은 항목을 선택하세요. AI가 프롬프트를 만들어드립니다.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PRACTICE_CARDS.map((card, index) => {
          const IconComponent = (Icons as any)[card.icon] || Icons.HelpCircle;
          
          return (
            <motion.button
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onSelect(card.id)}
              className={`p-6 text-left rounded-[2rem] border-2 transition-all group relative overflow-hidden flex flex-col justify-between h-44 ${
                selectedId === card.id
                  ? 'border-primary bg-white shadow-xl shadow-blue-100 ring-4 ring-blue-50'
                  : 'border-transparent bg-white hover:border-primary hover:shadow-xl hover:shadow-blue-50'
              }`}
            >
              <div className="flex items-start justify-between w-full">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-all ${
                  selectedId === card.id ? 'bg-primary text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-100 group-hover:text-primary group-hover:scale-110'
                }`}>
                  <IconComponent size={24} />
                </div>
                {index === 1 && (
                  <div className="bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full">추천</div>
                )}
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-1 text-slate-900">{card.title}</h4>
                <p className="text-xs text-gray-400 leading-snug">{card.description}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
