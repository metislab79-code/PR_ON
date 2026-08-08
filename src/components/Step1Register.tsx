/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CompanyProfile } from "../types";
import { 
  INDUSTRIES, 
  EVIDENCE_OPTIONS, 
  PROMOTION_GOALS, 
  CHANNELS, 
  BRAND_TONES 
} from "../constants";
import { ChevronRight, ChevronLeft, Check, HelpCircle, Info } from "lucide-react";

interface Step1RegisterProps {
  profile: CompanyProfile;
  setProfile: (profile: CompanyProfile) => void;
  step?: 'company' | 'customer' | 'core';
  onNext: () => void;
  onReachedEnd?: (isEnd: boolean) => void;
}

interface ConfigItem {
  key: keyof CompanyProfile;
  label: string;
  sub: string;
  placeholder?: string;
  type?: 'select' | 'multi-select';
  options?: string[];
}

export default function Step1Register({ profile, setProfile, step = 'company', onNext, onReachedEnd }: Step1RegisterProps) {
  const stepsConfig: Record<'company' | 'customer' | 'core', ConfigItem[]> = {
    company: [
      { key: 'companyName', label: '브랜드/기관명', sub: '홍보할 브랜드, 기관, 또는 프로젝트 이름을 적어주세요.', placeholder: '예: 가평 자라섬 꽃 페스타' },
      { key: 'region', label: '지역', sub: '어느 지역을 기반으로 하나요?', placeholder: '예: 경기도 가평군' },
      { key: 'industry', label: '분야', sub: '활동 분야를 선택해주세요. (다수 선택 가능)', type: 'multi-select', options: INDUSTRIES },
      { key: 'productService', label: '주요 내용/서비스', sub: '고객이나 시민에게 제공하는 핵심 내용을 적어주세요.', placeholder: '예: 수만 평 대지에 펼쳐진 꽃 정원과 힐링 프로그램' },
      { key: 'representativeProduct', label: '대표 항목', sub: '가장 집중적으로 홍보하고 싶은 것을 하나 적어주세요.', placeholder: '예: 자라섬 가을 꽃 축제' }
    ],
    customer: [
      { key: 'customer', label: '주요 고객', sub: '이 제품을 가장 필요로 하는 사람은 누구인가요?', placeholder: '예: 20~40대 온라인 간편식 구매자, 여수 여행객' },
      { key: 'customerProblem', label: '고객의 어려움', sub: '고객은 현재 어떤 문제나 불편을 겪고 있나요?', placeholder: '예: 수산물 손질이 까다롭고 집에서 신선하게 요리하기 어렵다' },
      { key: 'solution', label: '해결방법', sub: '우리 제품은 그 문제를 어떻게 해결하나요?', placeholder: '예: 10년 수산 유통 전문가가 엄선한 신선 수산물을 밀키트로 제공' }
    ],
    core: [
      { key: 'differentiation', label: '차별점', sub: '비슷한 제품과 비교했을 때 무엇이 다른가요?', placeholder: '예: 10년 수산 유통 경력, 현지 직송, 지역 관광 연계 스토리' },
      { key: 'evidence', label: '신뢰할 수 있는 근거', sub: '확인할 수 있는 사실만 선택해주세요.', type: 'multi-select', options: EVIDENCE_OPTIONS },
      { key: 'promotionGoal', label: '홍보 목적', sub: '이번 홍보의 가장 큰 목표는 무엇인가요?', type: 'select', options: PROMOTION_GOALS },
      { key: 'channels', label: '홍보채널', sub: '주로 홍보할 채널을 선택해주세요.', type: 'multi-select', options: CHANNELS },
      { key: 'brandTone', label: '브랜드 말투', sub: '어떤 분위기로 고객에게 말할까요?', type: 'select', options: BRAND_TONES }
    ]
  };

  const currentConfigs = stepsConfig[step];

  useEffect(() => {
    onReachedEnd?.(true);
  }, [step, onReachedEnd]);

  const updateProfile = (key: string, value: any) => {
    setProfile({ ...profile, [key]: value });
  };

  const toggleMultiSelect = (key: string, value: string) => {
    const currentValues = (profile[key as keyof CompanyProfile] as string[]) || [];
    if (currentValues.includes(value)) {
      updateProfile(key, currentValues.filter(v => v !== value));
    } else {
      updateProfile(key, [...currentValues, value]);
    }
  };

  const stepLabels = {
    company: "기본 정보 입력",
    customer: "고객 및 가치 정의",
    core: "메시지 및 채널 설정"
  };

  return (
    <div className="max-w-2xl mx-auto py-4">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">{stepLabels[step]}</h2>
        <p className="text-slate-500">홍보에 필요한 정보를 구체적으로 입력해주세요.</p>
      </div>

      <div className="space-y-12">
        {currentConfigs.map((config) => (
          <motion.div
            key={config.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex flex-col gap-1">
              <label className="text-lg font-bold text-slate-800 flex items-center gap-2">
                {config.label}
              </label>
              <p className="text-sm text-slate-500">{config.sub}</p>
            </div>

            {config.type === 'select' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {config.options?.map(opt => (
                  <button
                    key={opt}
                    onClick={() => updateProfile(config.key, opt)}
                    className={`p-4 text-left rounded-2xl border-2 transition-all flex items-center justify-between group ${
                      profile[config.key as keyof CompanyProfile] === opt
                        ? 'border-primary bg-blue-50 text-primary shadow-md shadow-blue-100'
                        : 'border-slate-100 hover:border-primary bg-white text-slate-600'
                    }`}
                  >
                    <span className="font-bold">{opt}</span>
                    {profile[config.key as keyof CompanyProfile] === opt ? (
                      <div className="w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center">
                        <Check size={12} strokeWidth={4} />
                      </div>
                    ) : (
                      <div className="w-5 h-5 border-2 border-slate-200 rounded-full group-hover:border-primary transition-colors" />
                    )}
                  </button>
                ))}
              </div>
            ) : config.type === 'multi-select' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {config.options?.map(opt => {
                  const isSelected = (profile[config.key as keyof CompanyProfile] as string[])?.includes(opt);
                  return (
                    <button
                      key={opt}
                      onClick={() => toggleMultiSelect(config.key, opt)}
                      className={`p-4 text-left rounded-2xl border-2 transition-all flex items-center justify-between group ${
                        isSelected
                          ? 'border-primary bg-blue-50 text-primary shadow-md shadow-blue-100'
                          : 'border-slate-100 hover:border-primary bg-white text-slate-600'
                      }`}
                    >
                      <span className="font-bold">{opt}</span>
                      {isSelected ? (
                        <div className="w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center">
                          <Check size={12} strokeWidth={4} />
                        </div>
                      ) : (
                        <div className="w-5 h-5 border-2 border-slate-200 rounded-full group-hover:border-primary transition-colors" />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="relative">
                <input
                  type="text"
                  placeholder={config.placeholder}
                  value={profile[config.key as keyof CompanyProfile] as string}
                  onChange={(e) => updateProfile(config.key, e.target.value)}
                  className="w-full p-5 text-lg font-bold bg-slate-50 border-2 border-transparent focus:border-primary focus:bg-white rounded-2xl transition-all outline-none shadow-inner"
                />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
