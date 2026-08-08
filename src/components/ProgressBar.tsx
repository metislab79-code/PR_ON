/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StepId } from "../types";
import { CheckCircle2 } from "lucide-react";

interface ProgressBarProps {
  currentStep: StepId;
  onStepClick: (step: StepId) => void;
}

const STEPS: { id: StepId; label: string }[] = [
  { id: 'company', label: '기본 정보' },
  { id: 'customer', label: '고객 이해' },
  { id: 'core', label: '핵심 메시지' },
  { id: 'select', label: '콘텐츠 선택' },
  { id: 'prompt', label: '프롬프트 완성' },
  { id: 'verify', label: '검증' },
  { id: 'action', label: '실행' },
];

export default function ProgressBar({ currentStep, onStepClick }: ProgressBarProps) {
  const currentIndex = STEPS.findIndex(s => s.id === currentStep);

  return (
    <div className="w-full">
      {/* Mobile view: simple step indicator */}
      <div className="md:hidden flex items-center justify-between px-2 mb-4">
        <span className="text-xs font-bold text-primary uppercase tracking-widest">
          Step {currentIndex + 1} of {STEPS.length}
        </span>
        <span className="text-sm font-bold text-slate-900">
          {STEPS[currentIndex].label}
        </span>
      </div>

      <div className="relative flex items-center justify-between px-2">
        {/* Background line */}
        <div className="absolute left-0 right-0 h-1 bg-brand-border -z-10" />
        
        {/* Active line */}
        <div 
          className="absolute left-0 h-1 bg-primary -z-10 transition-all duration-500 ease-out" 
          style={{ width: `${(currentIndex / (STEPS.length - 1)) * 100}%` }}
        />

        {STEPS.map((step, index) => {
          const isActive = step.id === currentStep;
          const isCompleted = index < currentIndex;

          return (
            <button
              key={step.id}
              onClick={() => index <= currentIndex && onStepClick(step.id)}
              disabled={index > currentIndex}
              className="flex flex-col items-center group disabled:cursor-not-allowed"
            >
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 border-4 ${
                  isActive 
                    ? 'bg-white border-primary text-primary scale-125 shadow-inner shadow-blue-100 ring-4 ring-blue-50' 
                    : isCompleted 
                      ? 'bg-primary border-primary text-white' 
                      : 'bg-white border-brand-border text-slate-300'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 size={14} />
                ) : (
                  <span className="text-[10px] font-bold">{index + 1}</span>
                )}
              </div>
              <span 
                className={`hidden md:block absolute -bottom-8 text-[10px] font-bold uppercase tracking-tighter whitespace-nowrap transition-colors ${
                  isActive ? 'text-primary' : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
