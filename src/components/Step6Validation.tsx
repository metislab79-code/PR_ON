/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { CheckCircle2, AlertCircle, HelpCircle, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";
import { CompanyProfile } from "../types";

interface Step6ValidationProps {
  profile: CompanyProfile;
  onNext: () => void;
}

type EvaluationStatus = 'pending' | 'success' | 'warning' | 'error';

interface CheckItem {
  id: string;
  question: string;
}

const CHECK_ITEMS: CheckItem[] = [
  { id: 'customer', question: '고객(또는 시민)이 누구인지 분명하게 보이는가?' },
  { id: 'problem', question: '고객의 문제나 필요 상황을 구체적으로 언급했는가?' },
  { id: 'diff', question: '핵심 차별점이 구체적으로 표현됐는가?' },
  { id: 'benefit', question: '타겟이 얻는 이익이나 즐거움이 나타나는가?' },
  { id: 'cta', question: '타겟의 다음 행동을 유도하는가?' },
  { id: 'fact', question: '과장되거나 확인되지 않은 내용은 없는가?' },
];

export default function Step6Validation({ profile, onNext }: Step6ValidationProps) {
  const [evaluations, setEvaluations] = useState<Record<string, EvaluationStatus>>({});

  const toggleEvaluation = (id: string, status: EvaluationStatus) => {
    setEvaluations({ ...evaluations, [id]: status });
  };

  const isComplete = Object.keys(evaluations).length === CHECK_ITEMS.length;

  return (
    <div className="max-w-3xl mx-auto py-4">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900 mb-3">결과 품질 점검</h2>
        <p className="text-slate-500">AI가 만든 결과를 다음 6가지 기준으로 직접 평가해보세요.</p>
      </div>

      <div className="space-y-4">
        {CHECK_ITEMS.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="p-6 bg-white border border-brand-border rounded-[2rem] shadow-sm hover:shadow-lg transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-2xl bg-blue-50 text-primary flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <p className="font-bold text-lg text-slate-800 leading-tight">{item.question}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleEvaluation(item.id, 'success')}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-1.5 transition-all ${
                    evaluations[item.id] === 'success' 
                      ? 'bg-green-100 text-green-700 shadow-sm border border-green-200' 
                      : 'bg-slate-50 text-slate-400 border border-transparent hover:bg-slate-100'
                  }`}
                >
                  <CheckCircle2 size={18} />
                  충족
                </button>
                <button
                  onClick={() => toggleEvaluation(item.id, 'warning')}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-1.5 transition-all ${
                    evaluations[item.id] === 'warning' 
                      ? 'bg-amber-100 text-amber-700 shadow-sm border border-amber-200' 
                      : 'bg-slate-50 text-slate-400 border border-transparent hover:bg-slate-100'
                  }`}
                >
                  <HelpCircle size={18} />
                  보완 필요
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Warnings based on company profile */}
      <div className="mt-12 p-8 bg-amber-50 rounded-[2rem] border border-amber-100">
        <h4 className="flex items-center gap-2 text-amber-700 font-bold mb-4 text-lg">
          <AlertTriangle size={24} />
          사실 검증 체크리스트
        </h4>
        <ul className="space-y-3 text-sm text-amber-800/80 font-bold">
          <li className="flex items-start gap-3">
            <span className="shrink-0 text-amber-400">●</span>
            <span>이름, 장소, 연락처, 운영시간이 실제 정보와 일치하는지 꼭 확인하세요.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 text-amber-400">●</span>
            <span>AI가 임의로 만든 인증, 실적, 성과, 후기는 절대 그대로 사용하지 마세요.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 text-amber-400">●</span>
            <span>제공되는 혜택이나 정보 관련 표현이 실제 내용과 다른지 점검하세요.</span>
          </li>
        </ul>
      </div>

      <div className="mt-10">
        <button
          onClick={onNext}
          disabled={!isComplete}
          className={`w-full py-5 rounded-[2rem] font-bold shadow-xl transition-all text-lg active:scale-95 ${
            isComplete 
              ? 'bg-primary text-white hover:bg-blue-800 shadow-blue-200' 
              : 'bg-slate-100 text-slate-300 cursor-not-allowed'
          }`}
        >
          {isComplete ? '점검 완료 - 마지막 단계로' : '모든 항목을 평가해주세요'}
        </button>
      </div>
    </div>
  );
}
