/**
 * Soa Studio 프리랜서 포트폴리오에 쓰는 연락처·서비스·메뉴 정보.
 *  · 가짜 후기·단가·성과 수치는 넣지 않습니다.
 *  · 총 실무 경력: 7년 (경력표 합계, 2026.12 기준)
 */

export const EMAIL = 'cuvely_@naver.com';
export const PHONE = '010-7302-9392';
export const PHONE_TEL = 'tel:01073029392';
export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('작업 문의 — Soa Studio')}`;
export const TOTAL_CAREER = '7년';

export interface ServiceLine {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export const SERVICE_LINES: ServiceLine[] = [
  {
    index: '01',
    title: '상세페이지 · 웹 디자인',
    description:
      '제품의 강점이 한눈에 읽히도록 구성과 흐름을 잡고, 구매까지 이어지는 상세페이지와 웹 페이지를 디자인합니다.',
    items: [
      '상세페이지 기획 · 레이아웃 · 디자인',
      '쇼핑몰 · 스마트스토어 · 브랜드 웹',
      '상품 컷 보정 · 합성',
    ],
  },
  {
    index: '02',
    title: '배너 · 마케팅 디자인',
    description:
      '시즌·기획전·이벤트에 맞는 배너와 포스터, 팝업을 만들어 브랜드의 메시지가 한눈에 보이게 합니다.',
    items: [
      '프로모션 · 기획전 배너',
      '포스터 · 팝업 · SNS 이미지',
      '카드뉴스 · 상세 배너',
    ],
  },
  {
    index: '03',
    title: '숏폼 · AI 영상 제작',
    description:
      '9:16 숏폼부터 브랜드 홍보영상까지 기획·컷편집·자막·모션을 한 흐름으로 제작하고, 생성형 AI로 이미지와 영상까지 확장합니다.',
    items: [
      '쇼츠 · 릴스 기획 · 편집',
      '브랜드 · 매장 홍보영상',
      'AI 이미지 · AI 숏폼 · 모션 그래픽',
    ],
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: '문의',
    description: '메일이나 전화로 작업 내용과 일정, 참고 자료를 보내 주세요.',
  },
  {
    step: '02',
    title: '기획 · 시안',
    description: '목적과 타깃을 정리하고 방향이 담긴 시안을 먼저 보여 드립니다.',
  },
  {
    step: '03',
    title: '수정',
    description: '시안을 바탕으로 자잘한 수정을 반영해 완성도를 높입니다.',
  },
  {
    step: '04',
    title: '최종 납품',
    description: '완성된 원본 파일과 채널별 규격에 맞춘 파일을 정리해 드립니다.',
  },
];

/** 작업물 카테고리 한글 라벨 */
export const CATEGORY_KO: Record<string, string> = {
  web: '상세페이지',
  promotion: '배너·프로모션',
  video: '영상',
  ai: 'AI',
};

/** 작업물 상세 스펙 표의 '역할' 문구 — 카테고리별 */
export const ROLE_BY_CATEGORY: Record<string, string> = {
  web: '상세페이지 · 웹 디자이너',
  promotion: '배너 · 마케팅 디자이너',
  video: '영상 기획 · 편집 디자이너',
  ai: 'AI 콘텐츠 디자이너',
};

export interface ToolTile {
  /** 타일 안 글자 표기 (Adobe 계열은 Ps·Ai·Pr·Ae) */
  mark: string;
  /** 글자 대신 아이콘을 쓸 때 */
  icon?: 'figma' | 'store' | 'sparkles' | 'chat';
  name: string;
  usage: string;
}

/**
 * 실제 작업물 데이터와 이력서에서 확인된 툴만 표시합니다.
 *  · 가짜 숙련도 퍼센트 수치는 넣지 않습니다.
 */
export const TOOL_TILES: ToolTile[] = [
  { mark: 'Ps', name: 'Adobe Photoshop', usage: '제품 컷 보정 · 합성' },
  { mark: 'Ai', name: 'Adobe Illustrator', usage: '배너 · 상세페이지 그래픽' },
  { mark: 'Pr', name: 'Adobe Premiere Pro', usage: '영상 컷 편집 · 자막' },
  { mark: 'Ae', name: 'Adobe After Effects', usage: '모션 그래픽 · 전환 효과' },
  { icon: 'figma', mark: 'Figma', name: 'Figma', usage: '웹 · UI 레이아웃' },
  { icon: 'store', mark: 'Cafe24', name: 'Cafe24 · 스마트스토어', usage: '쇼핑몰 상세페이지' },
  { icon: 'sparkles', mark: 'AI', name: 'AI 이미지 · 영상', usage: '생성형 컷 · 숏폼' },
  { icon: 'chat', mark: 'GPT', name: 'ChatGPT', usage: '카피 · 기획 정리' },
];

/** 상단 메뉴 — 3개만 깔끔하게 */
export const NAV_LINKS = [
  { href: '#work', label: '작업물' },
  { href: '#services', label: '서비스' },
  { href: '#contact', label: '문의하기' },
];
