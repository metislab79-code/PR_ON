/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { CompanyProfile } from "../types";
import { Copy, Check, ExternalLink, RefreshCcw, FileText, Download } from "lucide-react";
import { motion } from "motion/react";

interface Step5PromptGeneratorProps {
  profile: CompanyProfile;
  practiceId: string;
  onNext: () => void;
}

const PROMPT_TEMPLATES: Record<string, string> = {
  intro: `당신은 브랜드와 기관의 핵심 메시지를 전문적으로 개발하는 디지털 홍보 카피라이터입니다.

다음 정보를 바탕으로 고객이나 시민이 쉽게 이해할 수 있는 한 줄 소개와 홍보 슬로건을 작성해주세요.

[기본 정보]
- 브랜드/기관명: {{companyName}}
- 지역: {{region}}
- 주요 내용·서비스: {{productService}}
- 주요 타겟: {{customer}}
- 타겟이 겪는 문제/상황: {{customerProblem}}
- 해결방식/제공가치: {{solution}}
- 차별점: {{differentiation}}
- 신뢰할 수 있는 근거: {{evidence}}
- 홍보 말투: {{brandTone}}

[작성 요청]
1. 누구나 이해할 수 있는 핵심 소개 50자
2. 홈페이지/소개용 문구 150자
3. 고객이 얻는 즐거움이나 이익이 드러나는 홍보 슬로건 5개
4. 차별점을 한 문장으로 정리
5. 타겟에게 가장 강조해야 할 핵심 메시지 1개

[작성 원칙]
- 최고의 품질, 혁신적인 기술, 고객 만족과 같은 추상적이고 뻔한 표현은 피합니다.
- 지역의 특징, 특산물, 준비 과정, 전문성 등 확인 가능한 구체적인 내용을 사용합니다.
- 공급자가 하고 싶은 말보다 사용자가 얻는 즐거움과 가치를 먼저 표현합니다.
- 입력하지 않은 인증, 실적, 수치, 효능을 임의로 만들지 않습니다.
- 쉽고 짧은 문장으로 작성합니다.`,

  sns: `당신은 지역 브랜드와 공공기관의 SNS 홍보를 전문적으로 지원하는 콘텐츠 마케터입니다.

다음 정보를 활용하여 실제 타겟이 공감하고 행동할 수 있는 SNS 홍보글 '최종 완성본'을 작성해주세요.

[홍보 정보]
이름: {{companyName}}
지역: {{region}}
주요내용: {{productService}}
주요타겟: {{customer}}
타겟문제: {{customerProblem}}
해결방법: {{solution}}
차별점: {{differentiation}}
근거: {{evidence}}
말투: {{brandTone}}

[작성 조건]
- 바로 복사해서 게시할 수 있는 완성된 형태여야 합니다.
- 잠재 고객이나 시민이 실제로 겪는 문제나 관심 있는 상황으로 시작하여 시선을 사로잡습니다.
- 특징을 나열하기보다 방문/구매 시 얻게 되는 경험과 즐거움을 강조합니다.
- {{brandTone}} 문체를 일관되게 사용합니다.
- 문단은 스마트폰에서 읽기 쉽도록 1~2문장씩 짧게 구분합니다.
- 마지막에는 방문, 예약, 문의 등 구체적인 행동 유도(CTA)를 포함합니다.

[출력 요청]
1. SNS 게시글 본문 (이모지 포함, 바로 복사 가능)
2. 이미지/카드뉴스 장별 문구 (1~5장)
3. 추천 해시태그 10개`,

  blog: `당신은 네이버 블로그 검색 이용방식과 지역 홍보에 익숙한 콘텐츠 작가입니다.

다음 정보를 바탕으로 유용한 정보를 주면서도 자연스럽게 홍보 대상을 알리는 '블로그 포스팅 본문'을 완성해주세요. 기획이 아닌 실제 발행할 수 있는 글 전체를 작성해야 합니다.

[홍보 정보]
{{companyName}} ({{region}}) - {{productService}}
타겟: {{customer}}
상황/문제: {{customerProblem}}
제공가치: {{solution}}
강점: {{differentiation}}
근거: {{evidence}}

[작성 요청]
1. 제목: 클릭을 부르는 블로그 제목 (가장 추천하는 1개)
2. 본문: 서론-본론-결론의 완성된 형태 (최소 1,500자 이상 권장)
   - 소제목을 활용하여 가독성을 높입니다.
   - 유익한 정보와 대상의 차별점을 자연스럽게 섞어 작성합니다.
   - 사진이 들어가면 좋은 위치에 [사진: 상세 설명] 형태로 표시해주세요.
3. 맺음말: 방문 안내 및 지도 삽입 안내 문구
4. 태그: 검색 노출용 태그 15개`,

  image: `다음 조건을 반영하여 실제 홍보에 사용할 수 있는 고품질 상업용 이미지 생성 프롬프트를 작성해주세요.

[홍보 대상]
{{representativeProduct}}

[기본 정보]
주요 타겟: {{customer}}
분위기: {{brandTone}}
지역: {{region}}

[출력 요청]
1. 한국어 이미지 프롬프트 (주인공, 행동, 배경, 스타일 4단계 공식 적용)
2. 영어 이미지 프롬프트
3. 짧은 프롬프트 버전
4. 네거티브 프롬프트
5. 이미지 제작 후 확인할 사항 5개`,

  shortform: `당신은 지역 홍보와 브랜드 숏폼 영상을 제작하는 영상 콘텐츠 전문 AI입니다.
기획안이나 프롬프트를 따로 작성하지 말고, 바로 영상 촬영과 편집에 사용할 수 있는 '8초 분량의 숏폼 영상 최종 시나리오' 그 자체를 완성된 형태로 작성해주세요.

[홍보 정보]
{{companyName}} ({{region}}) - {{productService}}
대표항목: {{representativeProduct}}
주요 타겟: {{customer}}
차별점: {{differentiation}}

[필수 조건]
1. 자막은 절대 넣지 마세요. (화면에 텍스트 자막이 없어야 함)
2. 내레이션과 대사는 모두 자연스러운 한국어로 작성하세요.
3. 시나리오는 0~8초 구간별로 상세하게 기술하세요.
   - 화면: 카메라 앵글, 피사체 움직임, 시각적 분위기
   - 오디오: 배경음악 스타일, 자연스러운 한국어 내레이션/대사

[출력 형식]
- 0~8초 시나리오 (표 또는 리스트 형태)
- 촬영 팁 및 주의사항`,

  business_plan: `당신은 지자체 사업 기획이나 정부지원사업용 기획서 작성을 돕는 전문 컨설턴트입니다.
다음 정보를 바탕으로 바로 활용 가능한 '기획서/사업계획서 핵심 요약본(One-Pager)'을 전문적인 어조로 작성해주세요.

[홍보 정보]
이름: {{companyName}} ({{region}})
산업/분야: {{industry}} / 운영기간: {{businessAge}}
제공내용: {{productService}} (대표항목: {{representativeProduct}})
주요 타겟: {{customer}} / 타겟의 문제/필요: {{customerProblem}}
해결책/방안: {{solution}}
차별화 요소: {{differentiation}}
증빙/성과: {{evidence}}
홍보 톤: {{brandTone}}

[작성 요청 항목]
1. 프로젝트 개요 (배경 및 필요성)
2. 타겟 분석 (타겟이 겪는 페인 포인트 및 니즈)
3. 추진 방안 (핵심 기능 및 제공 가치)
4. 차별화 전략 (타 대상 대비 강점)
5. 기대효과 및 향후 계획

[작성 규칙]
- 전문적인 용어를 사용하되 가독성 있게 작성하세요.
- 각 항목별로 구체적인 근거가 있다면 강조하세요.`,

  osmu: `당신은 지자체와 지역 브랜드를 위한 고전환율 홍보 페이지를 제작하는 전문 웹 개발자이자 카피라이터입니다.

다음 정보를 바탕으로 타겟의 시선을 사로잡고 목표 행동으로 연결되는 '한 페이지 분량의 HTML 코드'를 직접 작성해주세요. 기획안이 아닌 실제 웹사이트 코드를 출력해야 합니다.

[홍보 정보]
{{companyName}} ({{region}}) - {{productService}}
주요 타겟: {{customer}}
차별점: {{differentiation}}
홍보 말투: {{brandTone}}

[작성 및 출력 조건]
1. 단일 HTML 파일 코드로 출력하세요. (<!DOCTYPE html> 포함)
2. 스타일링은 CDN 방식으로 Tailwind CSS를 사용하세요.
3. 디자인은 현대적이고 깔끔하며, 모바일 최적화가 되어야 합니다.
4. 주요 섹션: 히어로(헤드라인), 방문/구매 필요성, 해결책(프로그램), 핵심 차별점, 신뢰 요소(후기/성과), 행동 유도(CTA 버튼).
5. {{brandTone}}에 맞는 문체와 색상을 사용하세요.
6. 이미지가 들어갈 곳은 플레이스홀더로 표현하세요.

[출력 요청]
- 전체 HTML/Tailwind CSS 코드`,

  qa: `당신은 고객이나 시민의 불편을 줄이고 브랜드의 신뢰를 높이는 소통 전문가입니다.

다음 정보를 바탕으로 문의에 대한 답변 템플릿을 만들어주세요.

[홍보 정보]
{{companyName}} ({{region}}) - {{productService}}
차별점: {{differentiation}}
근거: {{evidence}}
말투: {{brandTone}}

[작성 요청]
1. 문자·채팅용 짧은 답변
2. 상세 안내용 답변
3. 불편 사항에 사용할 공감 문장
4. 추가 확인 질문
5. 상담/안내 종료 문장

[답변 조건]
- 질문에 직접 답하고, 모르는 내용은 확인이 필요하다고 안내합니다.
- 친절하지만 지나치게 장황하지 않게 작성합니다.
- 불만 문의에는 변명보다 공감, 사실확인, 해결절차 순서로 답합니다.`,

  calendar: `당신은 홍보 인력이 부족한 상황에서도 효율적인 디지털 홍보 계획을 설계하는 전문가입니다.

다음 정보를 바탕으로 한 달(4주) 동안 실행할 수 있는 홍보 콘텐츠 계획을 작성해주세요.

[홍보 정보]
{{companyName}} ({{region}}) - {{productService}}
타겟: {{customer}}
차별점: {{differentiation}}

[작성 요청]
1. 4주 콘텐츠 캘린더 (주차별 주제, 채널, 핵심 메시지)
2. 각 콘텐츠의 제작 난이도 (쉬움, 보통, 도전)
3. 적은 비용과 시간으로 제작 가능한 간단한 콘텐츠 구분
4. 실행 우선순위 제안

[원칙]
- 실제 수행할 수 있는 현실적인 수준으로 제안합니다.
- 단순 홍보만 반복하지 않고 정보, 공감, 신뢰 콘텐츠를 균형 있게 배치합니다.`
};

export default function Step5PromptGenerator({ profile, practiceId, onNext }: Step5PromptGeneratorProps) {
  const [prompt, setPrompt] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const generateContent = async () => {
      setLoading(true);
      const template = PROMPT_TEMPLATES[practiceId] || "템플릿을 찾을 수 없습니다.";
      
      let processed = template;
      const variables: Record<string, any> = { ...profile };
      for (const [key, value] of Object.entries(variables)) {
        const val = Array.isArray(value) ? value.join(", ") : value;
        processed = processed.replace(new RegExp(`{{${key}}}`, 'g'), val || "(입력 안 됨)");
      }

      // If it's shortform or business plan, we want to generate the ACTUAL content using Gemini
      if (practiceId === 'shortform' || practiceId === 'business_plan') {
        try {
          const response = await fetch("/api/ai/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: processed }),
          });
          
          if (response.ok) {
            const data = await response.json();
            setPrompt(data.result);
          } else {
            // Fallback to prompt if API fails
            setPrompt(processed);
          }
        } catch (error) {
          console.error("Failed to generate content:", error);
          setPrompt(processed);
        }
      } else {
        // For other practices, we still just provide the prompt for now
        // to keep existing behavior unless requested otherwise
        setPrompt(processed);
      }
      
      setLoading(false);
    };

    generateContent();
  }, [practiceId, profile]);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTxt = () => {
    const element = document.createElement("a");
    const file = new Blob([prompt], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `홍보AI_프롬프트_${practiceId}.txt`;
    document.body.appendChild(element);
    element.click();
  };

  const isGenerated = practiceId === 'shortform' || practiceId === 'business_plan';
  const getGeneratedTitle = () => {
    if (practiceId === 'shortform') return "영상 시나리오가 완성되었습니다";
    if (practiceId === 'business_plan') return "사업계획서 요약본이 완성되었습니다";
    return "콘텐츠가 완성되었습니다";
  };
  const getGeneratedSub = () => {
    if (practiceId === 'shortform') return "이 시나리오를 바탕으로 바로 영상을 촬영해보세요.";
    if (practiceId === 'business_plan') return "이 내용을 바탕으로 사업계획서를 보완해보세요.";
    return "생성된 내용을 확인하고 활용해보세요.";
  };
  const getLoadingText = () => {
    if (practiceId === 'shortform') return "AI가 시나리오를 작성하고 있습니다...";
    if (practiceId === 'business_plan') return "AI가 사업계획서를 작성하고 있습니다...";
    return "AI가 콘텐츠를 생성하고 있습니다...";
  };
  const getCopyButtonText = () => {
    if (practiceId === 'shortform') return "시나리오 복사하기";
    if (practiceId === 'business_plan') return "사업계획서 복사하기";
    return "내용 복사하기";
  };
  const getFooterText = () => {
    if (practiceId === 'shortform') return "“AI가 생성한 시나리오를 바탕으로 촬영 시 안전에 유의하고 내용을 반드시 확인하세요.”";
    if (practiceId === 'business_plan') return "“AI가 생성한 사업계획서는 참고용이며, 실제 제출 시 반드시 수정 및 보완이 필요합니다.”";
    return "“AI가 생성한 내용을 반드시 확인하고 필요에 맞게 수정하여 사용하세요.”";
  };

  return (
    <div className="max-w-4xl mx-auto py-4">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-primary mb-2">
            {isGenerated ? getGeneratedTitle() : "프롬프트가 완성되었습니다"}
          </h2>
          <p className="text-slate-500">
            {isGenerated ? getGeneratedSub() : "이 내용을 복사해서 ChatGPT나 Gemini 같은 AI에 입력하세요."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={downloadTxt}
            className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2 text-sm font-bold"
          >
            <Download size={18} />
            파일 저장
          </button>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -top-3 left-8 px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full z-10 uppercase tracking-widest shadow-lg">
          {isGenerated ? "Generated Scenario" : "Prompt for AI"}
        </div>
        
        {loading ? (
          <div className="w-full h-80 bg-slate-50 rounded-[2rem] border-2 border-brand-border flex flex-col items-center justify-center gap-4">
            <RefreshCcw className="text-primary animate-spin" size={40} />
            <p className="text-slate-400 font-bold">
              {isGenerated ? getLoadingText() : "최적의 프롬프트를 구성하고 있습니다..."}
            </p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <textarea
              readOnly
              value={prompt}
              className="w-full h-96 p-10 pt-12 bg-slate-50 border-2 border-brand-border rounded-[2rem] text-slate-700 font-mono text-sm leading-relaxed focus:border-primary transition-all outline-none resize-none shadow-inner"
            />
            
            <button
              onClick={handleCopy}
              className={`absolute right-6 bottom-6 px-10 py-4 rounded-[2rem] font-bold flex items-center gap-2 transition-all shadow-xl active:scale-95 text-lg ${
                copied ? 'bg-green-500 text-white shadow-green-100' : 'bg-primary text-white hover:bg-blue-800 shadow-blue-200'
              }`}
            >
              {copied ? <Check size={20} strokeWidth={3} /> : <Copy size={20} />}
              {copied ? '복사 완료!' : isGenerated ? getCopyButtonText() : '프롬프트 복사하기'}
            </button>
          </motion.div>
        )}
      </div>

      {!isGenerated && (
        <div className="mt-8 p-8 bg-blue-50/50 rounded-[2rem] border border-blue-100">
          <div className="flex gap-4">
            <div className="p-3 bg-primary text-white rounded-2xl h-fit shadow-lg shadow-blue-100">
              <ExternalLink size={24} />
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-lg text-slate-900">어디에 사용하면 되나요?</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                복사한 프롬프트를 아래 서비스 중 하나에 붙여넣고 엔터를 누르세요. <br/>
                <b>ChatGPT</b>, <b>Gemini</b>, <b>Claude</b> 등 모든 생성형 AI에서 사용할 수 있습니다.
              </p>
              <div className="flex flex-wrap gap-3 pt-3">
                <a href="https://chatgpt.com" target="_blank" rel="noreferrer" className="px-4 py-2 bg-white border border-slate-200 text-xs font-bold rounded-xl hover:border-primary hover:text-primary transition-all shadow-sm">ChatGPT 열기</a>
                <a href="https://gemini.google.com" target="_blank" rel="noreferrer" className="px-4 py-2 bg-white border border-slate-200 text-xs font-bold rounded-xl hover:border-primary hover:text-primary transition-all shadow-sm">Gemini 열기</a>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-12 text-center text-slate-400 text-xs italic">
        {isGenerated 
          ? getFooterText()
          : "“생성된 프롬프트를 AI에 입력한 후 결과의 가격, 수치, 인증, 효능, 연락처를 반드시 확인하세요.”"}
      </div>
    </div>
  );
}
