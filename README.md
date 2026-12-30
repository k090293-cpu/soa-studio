# SOA STUDIO — 소아디자이너 프리랜서 포트폴리오

레퍼런스 PDF의 화이트 에디토리얼 레이아웃을 **블랙 & 레드** 컬러로 옮긴 프리랜서 포트폴리오입니다.
기존 `repos/soa`(`https://soa-eight.vercel.app`)는 건드리지 않으며, 작업물은 라이브 API에서 그대로 읽어 옵니다.

## 스택
- Vite + React 19 + TypeScript + Tailwind CSS v4
- 자체 호스팅 서체: `Fredoka`(레드 워드마크·영문 디스플레이) · `Caveat`(Soa Designer 서명 스크립트) — `public/fonts`
- 한글 본문: Pretendard (CDN)
- 아이콘: lucide-react
- 시그니처 모티프: 둥글고 도톰한 레드 애스터리스크 `src/components/Asterisk.tsx` (워드마크 8갈래 · 섹션 제목 7갈래)

## 컬러 토큰 (`src/index.css`)
- 배경 `#FFFFFF` / 서브 표면 `#F7F7F5`
- 잉크(블랙) `#111111` · 보조 텍스트 `#555555` / `#8A8A8A` · 헤어라인 `#E5E5E5`
- 포인트 레드 `#D92B2B` (호버 `#B91C1C`)

## 화면 구성
- `Nav`: 작은 레드 ✱ + `Soa Studio` · `작업물` · `서비스` · 레드 `쪽지 남기기` 알약 (모바일 햄버거 드로어)
- `Hero` (PDF 1페이지 오마주): `FREELANCE DESIGNER` 라벨 · 초대형 레드 `Portfoli✱` 워드마크 위에 겹치는 블랙 스크립트 서명 `Soa Designer` · 연락처 바(레드 원형 아이콘) · 조용한 CTA 2개
- `Profile` (PDF 2페이지 오마주): 타원형 프레임 안 소아디자이너 실제 증명사진(`public/profile-soa.jpg`) · "✱소아디자이너입니다." · 소개 4줄 · 연락처 · 요약 배지(`7년 경력` · `91+ 프로젝트`)
- `Work`: 91건 그리드(PC 3열·모바일 2열, 12건씩 더 보기, GIF 우선 정렬) · 필터 탭 `전체(91)` `상세페이지(18)` `배너·프로모션(33)` `영상(39)` `AI(1)`
- `ProjectModal` (PDF 5~7페이지 오마주): 화이트 모달 · 레드 ✱ + `Project NN` · 개요/기획 · 얇은 블랙 가로줄 스펙 표(레드 라벨: 작업 범위·역할·연도·카테고리·사용 툴) · YouTube 임베드 또는 세로 통스크롤 이미지 (디바이스 목업 없음)
- `Services`: 의뢰 가능한 3가지 서비스 · `Tools & Skills` 아이콘 타일(가짜 퍼센트 없음) · 4단계 진행 방식
- `Contact` + `Footer`: 이메일 원클릭 복사 · `쪽지 남기기`(레드, 전용 쪽지 페이지 `#note` 이동) · `© 2026 Soa Studio` · 전화번호는 노출하지 않음
- `Note` (`#note`, `/note` rewrite): 무료 쪽지 작성 페이지 — 이름/업체명·회신 연락처·문의 종류·쪽지 내용을 FormSubmit AJAX(`formsubmit.co/ajax/cuvely_@naver.com`)로 소아디자이너 메일함에만 전송. 제출 내용은 브라우저나 사이트에 저장하지 않음. 전송 실패 시 메일 보내기·이메일 복사 폴백 제공.
- `#performance` 성과 섹션·성과 메뉴·운영 채널 수치 없음

## 작업물 데이터 (두 사이트 동기화)
1. 브라우저에서 `/api/content` → `https://soa-eight.vercel.app/api/content` 순으로 라이브 fetch 시도
2. 둘 다 실패하면 번들 스냅샷 `src/data/projectsSnapshot.json` 사용 (91건)
3. `npm run build`(prebuild) 때 `scripts/sync-snapshot.mjs`가 라이브 API를 다시 읽어 스냅샷을 갱신
   · 네트워크 실패 또는 라이브 건수가 기존보다 적으면 기존 스냅샷을 유지
4. 이미지 `/api/media/...` 주소는 `https://soa-eight.vercel.app/api/media/...` 절대 주소로 변환해 표시
5. `vercel.json` rewrites: 배포 시 `/api/content`·`/api/media/*`를 기존 사이트로 프록시

## 명령어
```bash
npm install
npm run dev        # 로컬 개발 (vite, 5180)
npm run build      # prebuild 스냅샷 동기화 + tsc + vite build → dist/
npm run preview    # 빌드 결과 미리보기 (5181)
npm run lint       # tsc --noEmit
```

## 배포
- GitHub `k090293-cpu/soa-studio` `main`에 푸시하면 Vercel 프로젝트(`soa-studio-blond.vercel.app`)가 자동 배포됩니다.
- `dist`는 `.gitignore`에 있지만 저장소에 커밋해 두므로 빌드 후 `git add -f dist`로 함께 올립니다(force push 금지).
- 기존 `k090293-cpu/soa` / `soa-eight.vercel.app`은 수정·덮어쓰기·삭제하지 않습니다.
