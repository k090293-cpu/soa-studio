/**
 * 라이브 포트폴리오(https://soa-eight.vercel.app/api/content)에서 작업물을 읽어
 * src/data/projectsSnapshot.json 을 갱신합니다.
 *
 *  · 빌드할 때(prebuild) 자동 실행되어, 두 사이트가 늘 같은 작업물을 보여 주게 합니다.
 *  · 네트워크가 없거나 응답이 비정상이면 기존 스냅샷을 그대로 두고 빌드를 계속합니다.
 *  · 라이브 작업물 수가 기존 스냅샷보다 적으면(일시적 오류일 수 있어) 덮어쓰지 않습니다.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LIVE_URL = 'https://soa-eight.vercel.app/api/content';
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, '../src/data/projectsSnapshot.json');

const readJson = async (file) => {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    return null;
  }
};

const prev = await readJson(OUT);

try {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  const res = await fetch(LIVE_URL, {
    signal: controller.signal,
    headers: { Accept: 'application/json', 'User-Agent': 'soa-studio-snapshot-sync' },
  });
  clearTimeout(timer);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (!json || !Array.isArray(json.projects) || json.projects.length === 0) {
    throw new Error('빈 작업물 응답');
  }
  if (prev && Array.isArray(prev.projects) && prev.projects.length > json.projects.length) {
    console.warn(
      `[snapshot] 라이브 ${json.projects.length}건 < 기존 스냅샷 ${prev.projects.length}건 — 기존 스냅샷 유지`,
    );
    process.exit(0);
  }
  const next = {
    updatedAt: json.updatedAt || new Date().toISOString(),
    syncedAt: new Date().toISOString(),
    source: LIVE_URL,
    count: json.projects.length,
    projects: json.projects,
  };
  await fs.writeFile(OUT, JSON.stringify(next, null, 1));
  console.log(`[snapshot] ${json.projects.length}건 동기화 완료 (${next.updatedAt})`);
} catch (error) {
  if (prev && Array.isArray(prev.projects) && prev.projects.length > 0) {
    console.warn(`[snapshot] 동기화 실패 — 기존 스냅샷 ${prev.projects.length}건 사용 (${error.message})`);
  } else {
    console.warn(`[snapshot] 동기화 실패 — 빈 스냅샷으로 진행 (${error.message})`);
    await fs.writeFile(
      OUT,
      JSON.stringify({ updatedAt: new Date().toISOString(), source: LIVE_URL, count: 0, projects: [] }, null, 1),
    );
  }
}
