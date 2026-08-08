/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RotateCcw, Home } from "lucide-react";

interface HeaderProps {
  onStartOver: () => void;
  onGoHome: () => void;
}

export default function Header({ onStartOver, onGoHome }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-white border-b border-brand-border z-50">
      <div className="max-w-6xl mx-auto h-full px-8 flex items-center justify-between">
        <button 
          onClick={onGoHome}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-blue-200">
            ON
          </div>
          <div className="text-left">
            <h1 className="font-bold text-xl text-primary leading-tight">홍보ON AI</h1>
            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">성공적인 홍보를 위한 디지털 홍보 실습 코치</p>
          </div>
        </button>

        <div className="flex items-center gap-3">
          <button 
            onClick={onGoHome}
            className="p-2.5 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-all"
            title="홈으로"
          >
            <Home size={22} />
          </button>
          
          <button 
            onClick={() => {
              if (confirm("모든 입력 정보가 삭제됩니다. 처음부터 다시 시작할까요?")) {
                onStartOver();
              }
            }}
            className="px-5 py-2 rounded-full border-2 border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-all group flex items-center gap-2"
          >
            <RotateCcw size={18} className="group-active:rotate-180 transition-transform duration-500" />
            <span className="text-sm font-bold">다시 시작</span>
          </button>
        </div>
      </div>
    </header>
  );
}
