/**
 * SOA STUDIO 사이트에 쓰는 검증된 경력·툴·브랜드·서비스 정보.
 *  · 경력: 2026-12-22 이력서 갱신 기준, 검증된 5곳만 (연봉·거주지 세부 등은 넣지 않음)
 *  · 총 실무 경력: 7년 0개월 (경력표 합계, 2026.12 기준)
 *  · 툴: 실제로 쓰는 10개만
 */

export const EMAIL = 'cuvely_@naver.com';
export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('프로젝트 문의 — SOA STUDIO')}`;
export const OLD_PORTFOLIO_URL = 'https://soa-eight.vercel.app';
export const TOTAL_CAREER = '7년 0개월';

export interface CareerItem {
  company: string;
  period: string;
  role: string;
}

export const CAREERS: CareerItem[] = [
  {
    company: '나는제주다(주)',
    period: '2026.07 — 재직중',
    role: '디자인팀 대리 · 시각디자이너',
  },
  {
    company: '(주) 인트로제주',
    period: '2026.04 — 2026.07',
    role: '사원 · 시각디자이너',
  },
  {
    company: 'MOAMO',
    period: '2020.09 — 2021.10',
    role: '웹디자인팀 사원',
  },
  {
    company: 'B.H.TEX',
    period: '2019.05 — 2019.12',
    role: '웹디자이너 사원',
  },
  {
    company: '이안워크스컴퍼니',
    period: '2018.08 — 2019.04',
    role: '웹디자인팀 사원',
  },
];

export const TOOLS = [
  'Photoshop',
  'Illustrator',
  'Premiere Pro',
  'After Effects',
  'Figma',
  'Cafe24',
  '스마트스토어',
  'AI 이미지 생성',
  'AI 영상 제작',
  'ChatGPT · 프롬프트',
];

/** 작업물 클라이언트에서 뽑은 함께한 브랜드 (중복·자체 제작 제외) */
export const BRANDS = [
  '유캐슬가구',
  '아이탐라',
  '더득',
  '나는제주다',
  '유씨엠',
  'MOAMO',
  'CN shop',
  '큐블리',
  '마스타하이볼',
  '리나플란 & 디아브',
  'CLAY',
  '한빛수산',
  '청귤감귤청',
  'Etnick Furniture',
  '제주 유기촌 농원',
];

export interface ServiceLine {
  index: string;
  tag: string;
  title: string;
  description: string;
  specs: { label: string; value: string }[];
  bullets: string[];
}

export const SERVICE_LINES: ServiceLine[] = [
  {
    index: '01',
    tag: 'DETAIL · PROMOTION (상세·프로모션)',
    title: '상세페이지 · 프로모션',
    description:
      '제품의 강점이 한눈에 읽히도록 상세페이지를 설계하고, 시즌·기획전·이벤트에 맞는 배너와 팝업을 만듭니다.',
    specs: [
      { label: '분량', value: '상세페이지 · 배너 · 팝업' },
      { label: '채널', value: '쇼핑몰 · 스마트스토어 · SNS' },
    ],
    bullets: ['상세페이지 기획 · 레이아웃 · 디자인', '프로모션 · 기획전 배너 · 팝업', '상품 컷 보정 · 합성'],
  },
  {
    index: '02',
    tag: 'SHORT-FORM · BRAND FILM (숏폼·브랜드 영상)',
    title: '숏폼 · 브랜드 영상',
    description:
      '9:16 숏폼부터 브랜드 홍보영상까지, 기획·컷편집·자막·모션을 한 흐름으로 제작합니다.',
    specs: [
      { label: '분량', value: '15~60초 · 9:16 / 16:9' },
      { label: '채널', value: '숏폼 · 브랜드 채널' },
    ],
    bullets: ['쇼츠 · 릴스 기획 · 편집', '브랜드 · 매장 홍보영상', '자막 · 모션 그래픽'],
  },
  {
    index: '03',
    tag: 'AI IMAGE · VIDEO (AI 이미지·영상)',
    title: 'AI 이미지 · 영상 제작',
    description:
      '생성형 AI로 상품·인물·배경 이미지를 만들고, AI 숏폼과 드라마형 영상으로 확장합니다.',
    specs: [
      { label: '결과물', value: 'AI 이미지 · 캐릭터 시트 · AI 영상' },
      { label: '형식', value: '9:16 세로 · 브랜드 키컷' },
    ],
    bullets: ['AI 이미지 · 캐릭터 시트', 'AI 숏폼 · 드라마형 영상', '프롬프트 설계 · 컷 보완'],
  },
];

/** 작업물 카테고리 한글 병기 (카드·상세의 카테고리 라벨 옆에 붙입니다) */
export const CATEGORY_KO: Record<string, string> = {
  web: '웹·상세페이지',
  promotion: '프로모션·마케팅',
  video: '영상·콘텐츠',
  ai: 'AI 디자인',
};

/** 상단 메뉴 — 영문 라벨 옆에 (한글) 병기를 함께 보여 줍니다. (WORK 바로 옆에 PERFORMANCE) */
export const NAV_LINKS = [
  { href: '#work', label: 'WORK', ko: '작업물' },
  { href: '#performance', label: 'PERFORMANCE', ko: '성과' },
  { href: '#career', label: 'CAREER', ko: '경력' },
  { href: '#services', label: 'SERVICES', ko: '서비스' },
  { href: '#about', label: 'ABOUT', ko: '소개' },
];
