import { TOTAL_CAREER } from '../data/site';
import Asterisk from './Asterisk';
import ContactStrip from './ContactStrip';

/**
 * PDF 2페이지(프로필) 오마주 —
 * 왼쪽 타원형 프레임 안 소아디자이너 실제 증명사진 · 오른쪽 "✱소아디자이너입니다." 헤드라인,
 * 담백한 소개 4줄, 레드 원형 아이콘 연락처, 요약 배지.
 */
export default function Profile({ projectCount }: { projectCount: number }) {
  return (
    <section id="about" className="border-t border-hair bg-base py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-20">
        <div className="mx-auto w-full max-w-[280px] sm:max-w-[330px] lg:max-w-[380px]">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[50%] border border-hair bg-surface">
            <img
              src="/profile-soa.jpg"
              alt="프리랜서 디자이너 소아디자이너 프로필 사진"
              width={1000}
              height={1500}
              loading="eager"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover object-[50%_20%]"
            />
          </div>
        </div>

        <div>
          <h2 className="relative break-keep text-[clamp(1.8rem,4.3vw,3.4rem)] font-extrabold leading-[1.18] tracking-[-0.04em] text-ink">
            <Asterisk
              spokes={7}
              className="absolute -left-9 top-[0.1em] hidden h-[0.72em] w-[0.72em] text-accent lg:block"
            />
            <Asterisk
              spokes={7}
              className="mr-2 inline-block h-[0.66em] w-[0.66em] -translate-y-[0.05em] text-accent lg:hidden"
            />
            <span className="text-accent">소아디자이너</span>입니다.
          </h2>

          <div className="mt-6 space-y-1 text-[14.5px] leading-[1.8] text-muted md:mt-8 md:text-[17px] md:leading-[1.85]">
            <p>7년간 상세페이지·웹 디자인, 배너·마케팅, 숏폼·AI 영상까지 폭넓게 작업해 왔습니다.</p>
            <p>브랜드의 메시지가 한눈에 읽히도록, 구성과 흐름부터 설계합니다.</p>
            <p>기획부터 디자인·제작·검수까지 직접 챙겨 채널의 톤을 일관되게 유지합니다.</p>
            <p>제주를 기반으로 전국 어디든 원격으로 함께합니다.</p>
          </div>

          <ContactStrip className="mt-8 md:mt-10" />

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-hair bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-ink">
              <Asterisk spokes={7} className="h-3 w-3 text-accent" />
              {TOTAL_CAREER} 경력
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-hair bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-ink">
              <Asterisk spokes={7} className="h-3 w-3 text-accent" />
              {projectCount}+ 프로젝트
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
