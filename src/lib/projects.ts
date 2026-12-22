import type { ContentSnapshot, MediaItem, MediaOrientation, Project } from '../types';

/** 기존 포트폴리오(soa-eight.vercel.app) — 미디어와 라이브 콘텐츠의 원본 주소 */
export const LIVE_ORIGIN = 'https://soa-eight.vercel.app';
export const LIVE_CONTENT_URL = `${LIVE_ORIGIN}/api/content`;

/**
 * 미디어 주소를 절대 주소로 바꿉니다.
 *  · 라이브 API의 `/api/media/...` 상대 경로 → soa-eight.vercel.app 원본
 *  · 이미 절대 주소 · data URL 은 그대로
 */
export function mediaUrl(url?: string): string {
  if (!url) return '';
  const raw = url.trim();
  if (!raw) return '';
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
  return `${LIVE_ORIGIN}${raw.startsWith('/') ? raw : `/${raw}`}`;
}

const GIF_URL = /\.gif(?:[?#]|$)/i;
const GIF_DATA_URL = /^data:image\/gif(?:;|,)/i;
const ANIMATED_WEBP_URL = /(?:^|[/_\-.])anim(?:ated)?[^/]*\.webp(?:[?#]|$)/i;

/** 표지가 움직이는 작업물인지 (GIF · 애니메이션 WebP) */
export function isAnimatedCover(project: Project): boolean {
  const cover = (project?.image || '').trim();
  if (!cover) return false;
  return GIF_DATA_URL.test(cover) || GIF_URL.test(cover) || ANIMATED_WEBP_URL.test(cover);
}

const parseDateMs = (value?: string | number): number => {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) return value;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return 0;
    if (/^\d{10,}$/.test(trimmed)) {
      const numeric = Number(trimmed);
      if (Number.isFinite(numeric)) return numeric;
    }
    const parsed = Date.parse(trimmed);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
};

/** 등록 시각(ms) — createdAt/uploadedAt 또는 `proj-<등록시각 ms>` id */
export function getRegisteredMs(project: Project): number {
  const explicit = parseDateMs(project.createdAt ?? project.uploadedAt);
  if (explicit > 0) return explicit;
  const match = /^proj-(\d{10,})$/.exec(project.id || '');
  if (match) {
    const ms = Number(match[1]);
    if (Number.isFinite(ms)) return ms;
  }
  return 0;
}

export function getProjectYear(project: Project): number {
  const digits = String(project.year ?? '').replace(/[^0-9]/g, '');
  if (digits.length < 4) return 0;
  const year = Number(digits.slice(0, 4));
  return Number.isFinite(year) ? year : 0;
}

/** 최신 날짜순: 연도 내림차순 → 등록 시각 내림차순 → 원래 순서 유지 */
export function sortByRecent(projects: Project[]): Project[] {
  return projects
    .map((project, index) => ({ project, index }))
    .sort((a, b) => {
      const yearDiff = getProjectYear(b.project) - getProjectYear(a.project);
      if (yearDiff !== 0) return yearDiff;
      const timeDiff = getRegisteredMs(b.project) - getRegisteredMs(a.project);
      if (timeDiff !== 0) return timeDiff;
      return a.index - b.index;
    })
    .map(({ project }) => project);
}

/**
 * 움직이는 목업 표지(GIF)를 맨 위에 고정하고, 그 아래에 나머지를 최신 날짜순으로 잇습니다.
 *  · 움직이는 카드끼리는 데이터 순서(메뉴당 3개씩 만든 순서)를 유지합니다.
 */
export function pinAnimatedFirst(projects: Project[]): Project[] {
  const animated = projects.filter(isAnimatedCover);
  const rest = projects.filter((project) => !isAnimatedCover(project));
  return [...animated, ...sortByRecent(rest)];
}

export function sortByName(projects: Project[]): Project[] {
  const animated = projects.filter(isAnimatedCover);
  const rest = projects.filter((project) => !isAnimatedCover(project));
  const byName = (a: Project, b: Project) => a.title.localeCompare(b.title, 'ko');
  return [...animated.sort(byName), ...rest.sort(byName)];
}

/** YouTube 영상 링크에서 11자 영상 ID 추출 */
export function extractYouTubeId(raw?: string): string | null {
  const input = (raw || '').trim();
  if (!input) return null;
  if (/^[A-Za-z0-9_-]{11}$/.test(input)) return input;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(input) ? input : `https://${input}`);
    const host = url.hostname.replace(/^(www|m)\./i, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = url.pathname.slice(1).split('/')[0];
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com' || host === 'music.youtube.com') {
      if (url.pathname === '/watch') {
        const v = url.searchParams.get('v');
        return v && /^[A-Za-z0-9_-]{11}$/.test(v) ? v : null;
      }
      const match = url.pathname.match(/\/(?:shorts|embed|live|v)\/([A-Za-z0-9_-]{11})/);
      return match ? match[1] : null;
    }
  } catch {
    return null;
  }
  return null;
}

export interface VideoInfo {
  videoId: string;
  sourceUrl: string;
  embedUrl: string;
  watchUrl: string;
  orientation: MediaOrientation;
}

/** 작업물에서 대표 영상 정보(유튜브 임베드)를 찾습니다 */
export function getVideoInfo(project: Project): VideoInfo | null {
  if (!project) return null;
  const galleryVideo = (project.gallery || []).find(
    (item) => item.type === 'video' && extractYouTubeId(item.url),
  );
  const raw = galleryVideo?.url || project.videoPreviewUrl || '';
  const videoId = extractYouTubeId(raw);
  if (!videoId) return null;
  const orientation: MediaOrientation =
    galleryVideo?.orientation === 'landscape' || galleryVideo?.orientation === 'portrait'
      ? galleryVideo.orientation
      : /\/shorts\//i.test(raw)
        ? 'portrait'
        : 'landscape';
  return {
    videoId,
    sourceUrl: raw,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    orientation,
  };
}

/** 상세 모달의 세로 통스크롤 이미지 목록 (갤러리 이미지 → 없으면 표지) */
export function getGalleryImages(project: Project): MediaItem[] {
  const images = (project.gallery || []).filter((item) => item.type === 'image' && item.url);
  if (images.length > 0) return images;
  return project.image ? [{ type: 'image', url: project.image, name: project.title }] : [];
}

/** 라이브 작업물 검색어 매칭 */
export function matchesQuery(project: Project, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    project.title,
    project.client,
    project.concept || '',
    project.overview || '',
    (project.tags || []).join(' '),
    (project.tools || []).join(' '),
  ]
    .join(' ')
    .toLowerCase();
  return q
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

/** 라이브 API → 실패 시 번들 스냅샷 순서로 최신 작업물을 읽어 옵니다 */
export async function fetchLiveContent(): Promise<ContentSnapshot | null> {
  const urls = ['/api/content', LIVE_CONTENT_URL];
  for (const url of urls) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      });
      clearTimeout(timer);
      if (!res.ok) continue;
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('json')) continue;
      const data = (await res.json()) as { projects?: Project[]; updatedAt?: string };
      if (Array.isArray(data?.projects) && data.projects.length > 0) {
        return {
          projects: data.projects,
          updatedAt: data.updatedAt,
          source: url,
          count: data.projects.length,
        };
      }
    } catch {
      clearTimeout(timer);
    }
  }
  return null;
}

export function formatUpdatedDate(iso?: string): string {
  if (!iso) return '2026.12.22';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '2026.12.22';
  const parts = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value || '';
  return `${get('year')}.${get('month')}.${get('day')}`;
}
