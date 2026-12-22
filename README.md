# SOA STUDIO — 김소아 포트폴리오 (신규)

`https://promptwhatstudio.com/` 스타일의 다크 시네마틱 에디토리얼 무드로 새로 만든 별도 포트폴리오입니다.
기존 `repos/soa`(`https://soa-eight.vercel.app`)는 건드리지 않으며, 작업물은 라이브 API에서 그대로 읽어 옵니다.

## 스택
- Vite + React 19 + TypeScript + Tailwind CSS v4
- 자체 호스팅 서체: `Archivo 800`(디스플레이) · `Instrument Serif Italic`(포인트) · `IBM Plex Mono`(라벨)
- 한글 본문: Pretendard (CDN)
- 아이콘: lucide-react

## 작업물 데이터 (두 사이트 동기화)
1. 브라우저에서 `/api/content` → `https://soa-eight.vercel.app/api/content` 순으로 라이브 fetch 시도
2. 둘 다 실패하면 번들 스냅샷 `src/data/projectsSnapshot.json` 사용 (2026-12-22 기준 91건)
3. `npm run build`(prebuild) 때 `scripts/sync-snapshot.mjs`가 라이브 API를 다시 읽어 스냅샷을 갱신
   · 네트워크 실패 또는 라이브 건수가 기존보다 적으면 기존 스냅샷을 유지
4. 이미지 `/api/media/...` 주소는 `https://soa-eight.vercel.app/api/media/...` 절대 주소로 변환해 표시
5. `vercel.json` rewrites: 배포 시 `/api/content`·`/api/media/*`를 기존 사이트로 프록시

## 스크린샷에 쓰는 정렬 규칙
- 최신순: 연도 내림차순 → 등록 시각(`proj-<ms>` id / `createdAt`) 내림차순 → 원래 순서
- 표지가 GIF인 "움직이는 목업" 카드를 각 블록 최상단에 고정 (DESIGN 6건 · VIDEO 3건 = 총 9건)
- 검색어·카테고리 탭·정렬을 바꾸면 표시 개수가 처음 10건으로 초기화, `더 보기`로 10건씩 추가

## 화면 구성
- `Hero`: 풀스크린 배경 슬라이드 4장(실제 대표 작업물), `Designs people *actually* stop for.`, 챕터 버튼·틱 진행 바
- `( 01 ) PROOF`: 7년 0개월 · 91건 · 39편 · 4개 분야
- `( 02 ) WORK`: VIDEO 39편(9:16) / DESIGN 52건(4:5) — 탭·검색·정렬·더 보기·다크 모달(YouTube 임베드 또는 원본 세로 통스크롤)
- `( 03 ) CAREER & TOOLS`: 검증된 경력 5곳(나는제주다(주)·(주) 인트로제주·MOAMO·B.H.TEX·이안워크스컴퍼니) + 툴 10개 + 함께한 브랜드 15곳
- `( 04 ) SERVICES`: 상세페이지·프로모션 / 숏폼·브랜드 영상 / AI 이미지·영상 제작
- `( 05 ) ABOUT` + `Footer`: 이메일 `cuvely_@naver.com` 복사 버튼, 기존 포트폴리오 링크

## 명령어
```bash
npm install
npm run dev        # 로컬 개발 (vite, 5180)
npm run build      # prebuild 스냅샷 동기화 + tsc + vite build → dist/
npm run preview    # 빌드 결과 미리보기 (5181)
npm run lint       # tsc --noEmit
```

## 배포 (아직 안 함)
- 새 GitHub 리포지토리 + Vercel 프로젝트를 별도 URL로 만들 때 그대로 올리면 됩니다.
- 기존 `k090293-cpu/soa` / `soa-eight.vercel.app`은 수정·덮어쓰기·삭제하지 않습니다.
