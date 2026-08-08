/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Rocket, Send, Calendar, CheckCircle, Sparkles } from "lucide-react";

const ACTION_OPTIONS = [
  "이번 주 SNS 게시물 1개 올리기",
  "기존 소개글 수정하기",
  "홍보 이미지 1개 만들기",
  "자주 묻는 질문(FAQ) 5개 정리하기",
  "한 달 치 콘텐츠 주제 만들기",
  "숏폼 홍보 영상 1개 촬영하기"
];

export default function Step7ActionCommit() {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [committed, setCommitted] = useState(false);

  const handleCommit = () => {
    if (selectedAction) {
      setCommitted(true);
      // Confetti effect or similar could be triggered here
    }
  };

  if (committed) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-blue-50 text-primary rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-blue-100 ring-8 ring-blue-50"
        >
          <Rocket size={48} />
        </motion.div>
        
        <h2 className="text-4xl font-bold text-primary mb-4">약속을 완료했습니다!</h2>
        <p className="text-xl text-slate-500 mb-10 leading-relaxed font-medium">
          홍보의 시작은 꾸준한 실행입니다. <br/>
          AI가 만든 초안을 바탕으로, 여러분의 진심을 담아 완성해보세요.
        </p>

        <div className="p-10 bg-primary rounded-[3rem] text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
          <p className="text-blue-100 font-bold uppercase tracking-widest text-[10px] mb-4 relative z-10">나의 실행 약속</p>
          <p className="text-3xl font-bold mb-8 relative z-10">“{selectedAction}”</p>
          <div className="flex items-center justify-center gap-2 text-sm font-bold text-blue-100 relative z-10">
            <Calendar size={20} />
            <span>오늘로부터 7일 이내 실행하기</span>
          </div>
          
          {/* Decorative circle */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        </div>

        <button 
          onClick={() => window.location.reload()}
          className="mt-12 text-slate-400 hover:text-primary font-bold flex items-center gap-2 mx-auto transition-all group"
        >
          <Sparkles size={20} className="text-secondary group-hover:scale-125 transition-transform" />
          다른 실습 더 해보기
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-4">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-primary mb-3">오늘의 실행 약속</h2>
        <p className="text-slate-500 font-medium">배운 내용을 실제 홍보에 바로 활용해볼까요? <br/>하나의 약속을 선택해주세요.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-10">
        {ACTION_OPTIONS.map((action) => (
          <button
            key={action}
            onClick={() => setSelectedAction(action)}
            className={`p-6 text-left rounded-[2rem] border-2 transition-all flex items-center justify-between group ${
              selectedAction === action
                ? 'border-primary bg-white text-primary shadow-xl shadow-blue-100 ring-4 ring-blue-50'
                : 'border-slate-100 hover:border-primary bg-white text-slate-600'
            }`}
          >
            <span className="font-bold text-xl">{action}</span>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
              selectedAction === action ? 'bg-primary border-primary text-white' : 'border-slate-200 text-transparent'
            }`}>
              <CheckCircle size={20} />
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={handleCommit}
        disabled={!selectedAction}
        className={`w-full py-6 rounded-[2rem] font-bold shadow-xl flex items-center justify-center gap-3 transition-all active:scale-95 text-xl ${
          selectedAction 
            ? 'bg-secondary text-white hover:bg-orange-600 shadow-orange-200' 
            : 'bg-slate-100 text-slate-300 cursor-not-allowed'
        }`}
      >
        <Send size={24} />
        약속하고 마무리하기
      </button>

      <p className="mt-8 text-center text-slate-400 text-sm font-bold uppercase tracking-tight">
        “AI는 초안을 만들고, 홍보는 우리가 완성합니다.”
      </p>
    </div>
  );
}
