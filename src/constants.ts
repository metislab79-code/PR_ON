/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const INDUSTRIES = [
  "식품 제조",
  "농산물 가공",
  "음식점·카페",
  "관광·축제",
  "숙박·레저",
  "소매·커머스",
  "제조업",
  "교육·문화",
  "공공기관·협회",
  "기타"
];

export const EVIDENCE_OPTIONS = [
  "누적 방문객/판매량",
  "고객/참여자 후기",
  "인증·특허",
  "수상 경력",
  "납품·협력 실적",
  "사용 원료/특산물",
  "제조·준비 과정",
  "전통/운영 기간",
  "지역 연계성",
  "아직 없음"
];

export const PROMOTION_GOALS = [
  "브랜드 인지도 높이기",
  "제품/서비스 판매 증대",
  "신규 고객/방문객 유치",
  "행사 참여자 모집",
  "상담·문의 활성화",
  "정책·사업 홍보",
  "신뢰도 및 이미지 제고"
];

export const CHANNELS = [
  "인스타그램",
  "네이버 블로그",
  "네이버 플레이스",
  "스마트스토어",
  "카카오톡 채널",
  "문자메시지",
  "홈페이지",
  "보도자료",
  "유튜브/숏폼",
  "당근마켓 지역광고"
];

export const BRAND_TONES = [
  "친근하고 편안하게",
  "전문적이고 신뢰감 있게",
  "따뜻하고 감성적으로",
  "간결하고 명확하게",
  "활기차고 젊게",
  "공공기관처럼 공식적으로"
];

export const PRACTICE_CARDS = [
  {
    id: "intro",
    title: "한 줄 핵심 소개",
    description: "무엇을 하는 곳인지 고객이 바로 이해하도록 정리합니다.",
    icon: "Building"
  },
  {
    id: "sns",
    title: "SNS 홍보글",
    description: "관심을 끌고 참여나 구매로 이어지는 게시글을 만듭니다.",
    icon: "Instagram"
  },
  {
    id: "blog",
    title: "블로그 콘텐츠",
    description: "검색에 도움이 되는 제목, 목차, 본문 프롬프트를 만듭니다.",
    icon: "FileText"
  },
  {
    id: "image",
    title: "홍보 이미지",
    description: "주인공, 배경, 스타일을 조합해 이미지 프롬프트를 만듭니다.",
    icon: "Image"
  },
  {
    id: "shortform",
    title: "숏폼 영상 시나리오",
    description: "영상미와 대사만으로 구성된 8초 숏폼 시나리오를 만듭니다.",
    icon: "Video"
  },
  {
    id: "osmu",
    title: "홍보 상세페이지",
    description: "신뢰를 얻고 목표 행동을 유도하는 페이지를 구성합니다.",
    icon: "Globe"
  },
  {
    id: "business_plan",
    title: "기획서/계획서 요약",
    description: "핵심 내용을 한눈에 보여주는 요약본을 만듭니다.",
    icon: "FileText"
  },
  {
    id: "calendar",
    title: "한 달 홍보계획",
    description: "4주 동안 실행할 콘텐츠 주제와 일정을 만듭니다.",
    icon: "Calendar"
  }
];

export const DEMO_COMPANY = {
  companyName: "가평 자라섬 꽃 페스타 (가평군청 관광과)",
  region: "경기도 가평군",
  industry: ["관광·축제", "공공기관·협회"],
  businessAge: "7회차 축제 (10년째 운영 중)",
  productService: "자라섬의 수만 평 대지에 펼쳐진 꽃 정원과 힐링 프로그램",
  representativeProduct: "자라섬 가을 꽃 축제",
  customer: "수도권 거주 가족 단위 관광객, 2030 사진 명소 탐방객",
  customerProblem: "주말에 멀리 가기는 부담스럽고, 자연 속에서 힐링하며 예쁜 사진을 남기고 싶다.",
  solution: "수도권에서 가까운 자라섬에서 대규모 정원과 다양한 문화공연, 지역 특산물을 한곳에서 즐기게 한다.",
  differentiation: "남한강을 배경으로 한 국내 최대 규모의 정원 축제, 가평군민이 직접 가꾼 정성, 다양한 문화공연 연계",
  evidence: ["수상 경력", "지역 연계성", "전통/운영 기간"],
  promotionGoal: "행사 참여자 모집",
  channels: ["인스타그램", "네이버 블로그", "보도자료", "유튜브/숏폼"],
  brandTone: "따뜻하고 감성적으로"
};
