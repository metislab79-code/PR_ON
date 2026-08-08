/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building2, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  Target, 
  ChevronRight, 
  ChevronLeft,
  RotateCcw,
  Save,
  Rocket
} from "lucide-react";
import { CompanyProfile, StepId } from "./types";
import { DEMO_COMPANY } from "./constants";
import ProgressBar from "./components/ProgressBar";
import Header from "./components/Header";
import Step1Register from "./components/Step1Register";
import Step4PracticeSelection from "./components/Step4PracticeSelection";
import Step5PromptGenerator from "./components/Step5PromptGenerator";
import Step6Validation from "./components/Step6Validation";
import Step7ActionCommit from "./components/Step7ActionCommit";

const INITIAL_PROFILE: CompanyProfile = {
  companyName: "",
  region: "",
  industry: [],
  businessAge: "",
  productService: "",
  representativeProduct: "",
  customer: "",
  customerProblem: "",
  solution: "",
  differentiation: "",
  evidence: [],
  promotionGoal: "",
  channels: [],
  brandTone: ""
};

export default function App() {
  const [currentStep, setCurrentStep] = useState<StepId>('home');
  const [profile, setProfile] = useState<CompanyProfile>(INITIAL_PROFILE);
  const [selectedPractice, setSelectedPractice] = useState<string | null>(null);
  const [isLastQuestionReached, setIsLastQuestionReached] = useState(false);

  useEffect(() => {
    // We now show all questions on one page for registration steps,
    // and other steps don't have sub-questions, so it's always "reached end"
    setIsLastQuestionReached(true);
  }, [currentStep]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("hongbo_ai_profile");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        
        // Migration: Ensure array fields are arrays
        if (typeof parsed.industry === 'string') parsed.industry = parsed.industry ? [parsed.industry] : [];
        if (typeof parsed.evidence === 'string') parsed.evidence = parsed.evidence ? [parsed.evidence] : [];
        if (typeof parsed.channels === 'string') parsed.channels = parsed.channels ? [parsed.channels] : [];
        
        if (!Array.isArray(parsed.industry)) parsed.industry = [];
        if (!Array.isArray(parsed.evidence)) parsed.evidence = [];
        if (!Array.isArray(parsed.channels)) parsed.channels = [];

        setProfile(parsed);
      } catch (e) {
        console.error("Failed to load saved profile", e);
      }
    }
  }, []);

  const saveProfile = (newProfile: CompanyProfile) => {
    setProfile(newProfile);
    localStorage.setItem("hongbo_ai_profile", JSON.stringify(newProfile));
  };

  const handleGoHome = () => {
    setCurrentStep('home');
  };

  const handleStartFromScratch = () => {
    setProfile(INITIAL_PROFILE);
    setCurrentStep('home');
    localStorage.removeItem("hongbo_ai_profile");
  };

  const handleUseDemo = () => {
    saveProfile(DEMO_COMPANY);
    setCurrentStep('company');
  };

  const handleNext = () => {
    const steps: StepId[] = ['company', 'customer', 'core', 'select', 'prompt', 'verify', 'action'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    const steps: StepId[] = ['company', 'customer', 'core', 'select', 'prompt', 'verify', 'action'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const isStepComplete = (step: StepId) => {
    switch (step) {
      case 'company':
        return !!(profile.companyName && profile.region && profile.industry.length > 0 && profile.productService && profile.representativeProduct);
      case 'customer':
        return !!(profile.customer && profile.customerProblem && profile.solution);
      case 'core':
        return !!(profile.differentiation && profile.evidence.length > 0 && profile.promotionGoal && profile.channels.length > 0 && profile.brandTone);
      case 'select':
        return !!selectedPractice;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-slate-900 font-sans selection:bg-blue-100">
      <Header onStartOver={handleStartFromScratch} onGoHome={handleGoHome} />
      
      <main className="max-w-6xl mx-auto px-4 pt-24 pb-32">
        {/* Intro Section if no company name yet or at home */}
        {currentStep === 'home' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8 py-12"
          >
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-primary">
                홍보가 막막할 때,<br/>질문에 답하기만 하세요
              </h1>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                홍보 대상의 정보를 입력하면 AI가 홍보에 바로 사용할 수 있는 <br className="hidden md:block"/>
                실습 프롬프트로 바꾸어드립니다.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => setCurrentStep('company')}
                className="w-full sm:w-auto px-10 py-5 bg-secondary text-white rounded-[2rem] font-bold shadow-lg shadow-orange-200 hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2 text-lg"
              >
                처음부터 시작하기
                <ChevronRight size={24} />
              </button>
              <button 
                onClick={handleUseDemo}
                className="w-full sm:w-auto px-10 py-5 bg-white text-slate-400 border-2 border-brand-border rounded-[2rem] font-bold shadow-sm hover:border-primary transition-all active:scale-95 text-lg"
              >
                예시 항목으로 체험하기
              </button>
            </div>

            <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: "💡", title: "쉬운 가이드", text: "AI를 몰라도 단계별로 안내합니다", color: "bg-blue-100" },
                { icon: "🎯", title: "맞춤형 결과", text: "내 사업에 딱 맞는 홍보글 완성", color: "bg-green-100" },
                { icon: "🚀", title: "즉시 실행", text: "복사해서 바로 사용하는 프롬프트", color: "bg-orange-100" }
              ].map((item, i) => (
                <div key={i} className="p-8 bg-white rounded-[2rem] border border-brand-border shadow-sm text-left">
                  <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center text-2xl mb-4`}>{item.icon}</div>
                  <h3 className="font-bold text-lg text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Multi-step Content */}
        {currentStep !== 'home' && (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Summary */}
            <aside className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-brand-border flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary bg-blue-50 px-2.5 py-1 rounded-md">현재 등록된 홍보 정보</span>
                  <button onClick={() => setCurrentStep('company')} className="text-xs text-gray-400 underline">수정</button>
                </div>
                
                <h2 className="text-2xl font-bold mb-6 text-primary">{profile.companyName || "이름 미입력"}</h2>
                
                <div className="text-sm text-gray-600 space-y-5">
                  <div className="pb-4 border-b border-dashed border-gray-100">
                    <p className="text-[11px] text-gray-400 font-bold mb-1 uppercase">지역 및 분야</p>
                    <p className="font-bold text-slate-800">{profile.region || "-"} / {profile.industry.length > 0 ? profile.industry.join(", ") : "-"}</p>
                  </div>
                  <div className="pb-4 border-b border-dashed border-gray-100">
                    <p className="text-[11px] text-gray-400 font-bold mb-1 uppercase">대표 항목</p>
                    <p className="font-bold text-slate-800">{profile.representativeProduct || "-"}</p>
                  </div>
                  <div className="pb-4 border-b border-dashed border-gray-100">
                    <p className="text-[11px] text-gray-400 font-bold mb-1 uppercase">주요 고객</p>
                    <p className="font-bold text-slate-800">{profile.customer || "-"}</p>
                  </div>
                  <div className="pb-4 border-b border-dashed border-gray-100">
                    <p className="text-[11px] text-gray-400 font-bold mb-1 uppercase">차별점</p>
                    <p className="font-bold text-slate-800">{profile.differentiation || "-"}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-400 font-bold mb-1 uppercase">홍보 말투</p>
                    <p className="font-bold text-primary">{profile.brandTone || "-"}</p>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-100">
                  <div className="bg-brand-bg p-4 rounded-2xl text-[13px] italic text-gray-500 leading-relaxed">
                    "{profile.companyName}은 {profile.region}에서 {profile.productService}를 제공합니다..."
                  </div>
                </div>
              </div>

              <div className="bg-[#E7F3E8] rounded-[2rem] p-6 border border-[#15803D]/10 flex items-center gap-4">
                <div className="w-12 h-12 bg-[#15803D] rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-lg shadow-green-100">💡</div>
                <div className="text-xs">
                  <p className="font-bold text-[#15803D] text-sm">코치의 한마디</p>
                  <p className="text-[#15803D]/80 leading-snug mt-0.5">실습 유형을 선택하시면<br/>최적의 프롬프트가 생성됩니다.</p>
                </div>
              </div>
            </aside>

            <div className="flex-1 space-y-8">
              <ProgressBar currentStep={currentStep} onStepClick={setCurrentStep} />
              
              <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-brand-border min-h-[500px] flex flex-col relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex-grow"
                  >
                    {currentStep === 'company' && (
                      <Step1Register 
                        profile={profile} 
                        setProfile={saveProfile} 
                        onNext={() => setCurrentStep('customer')} 
                        onReachedEnd={setIsLastQuestionReached}
                      />
                    )}
                    {currentStep === 'customer' && (
                      <Step1Register 
                        profile={profile} 
                        setProfile={saveProfile} 
                        step="customer"
                        onNext={() => setCurrentStep('core')} 
                        onReachedEnd={setIsLastQuestionReached}
                      />
                    )}
                    {currentStep === 'core' && (
                      <Step1Register 
                        profile={profile} 
                        setProfile={saveProfile} 
                        step="core"
                        onNext={() => setCurrentStep('select')} 
                        onReachedEnd={setIsLastQuestionReached}
                      />
                    )}
                    {currentStep === 'select' && (
                      <Step4PracticeSelection 
                        selectedId={selectedPractice} 
                        onSelect={(id) => setSelectedPractice(id)} 
                      />
                    )}
                    {currentStep === 'prompt' && (
                      <Step5PromptGenerator 
                        profile={profile} 
                        practiceId={selectedPractice || ""} 
                        onNext={() => setCurrentStep('verify')}
                      />
                    )}
                    {currentStep === 'verify' && (
                      <Step6Validation 
                        profile={profile}
                        onNext={() => setCurrentStep('action')}
                      />
                    )}
                    {currentStep === 'action' && (
                      <Step7ActionCommit />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-12 pt-8 border-t border-slate-50">
                  <button
                    onClick={handleBack}
                    disabled={currentStep === 'company'}
                    className={`flex items-center gap-1 px-4 py-2 rounded-xl transition-colors font-bold ${
                      currentStep === 'company' 
                        ? 'text-slate-200 cursor-not-allowed' 
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                    }`}
                  >
                    <ChevronLeft size={20} />
                    이전 단계
                  </button>
                  
                  {currentStep !== 'action' && (
                    <div className="flex items-center gap-4 ml-auto">
                      {selectedPractice && (
                        <p className="text-sm text-gray-400 hidden sm:block">현재 선택: <span className="text-primary font-bold">{selectedPractice}</span></p>
                      )}
                      <motion.button
                        whileHover={(isStepComplete(currentStep) && isLastQuestionReached) || currentStep === 'prompt' || currentStep === 'verify' ? { scale: 1.05 } : {}}
                        whileTap={(isStepComplete(currentStep) && isLastQuestionReached) || currentStep === 'prompt' || currentStep === 'verify' ? { scale: 0.95 } : {}}
                        onClick={handleNext}
                        disabled={(!isStepComplete(currentStep) || !isLastQuestionReached) && currentStep !== 'prompt' && currentStep !== 'verify'}
                        className={`px-10 py-4 rounded-2xl font-bold transition-all flex items-center gap-3 text-lg ${
                          (isStepComplete(currentStep) && isLastQuestionReached) || currentStep === 'prompt' || currentStep === 'verify'
                            ? 'bg-secondary text-white shadow-lg shadow-orange-200 cursor-pointer'
                            : 'bg-slate-100 text-slate-300 cursor-not-allowed opacity-60'
                        }`}
                      >
                        {currentStep === 'prompt' || currentStep === 'verify' ? '실습 진행하기' : '다음 단계'}
                        <ChevronRight size={24} />
                      </motion.button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Sticky footer for branding */}
      <footer className="fixed bottom-0 left-0 right-0 py-4 bg-white/80 backdrop-blur-md border-t border-slate-100 text-center z-40">
        <p className="text-xs text-slate-400 font-medium tracking-tight uppercase">
          AI는 초안을 만들고, 사람은 사실을 확인합니다
        </p>
      </footer>
    </div>
  );
}
