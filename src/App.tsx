import { useEffect, useState } from 'react';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Note from './components/Note';
import Profile from './components/Profile';
import Services from './components/Services';
import Work from './components/Work';
import snapshot from './data/projectsSnapshot.json';
import { fetchLiveContent } from './lib/projects';
import type { ContentSnapshot, Project } from './types';

const SNAPSHOT = snapshot as unknown as ContentSnapshot;

type Route = 'home' | 'note';

function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

function readRoute(): Route {
  if (normalizePath(window.location.pathname) === '/note') return 'note';
  const hash = window.location.hash.replace(/^#/, '').split('?')[0];
  return hash === 'note' ? 'note' : 'home';
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => readRoute());
  const [projects, setProjects] = useState<Project[]>(SNAPSHOT.projects || []);
  const [updatedAt, setUpdatedAt] = useState<string | undefined>(SNAPSHOT.updatedAt);

  useEffect(() => {
    const onRouteChange = () => {
      const next = readRoute();
      setRoute(next);
      if (next === 'note') window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    let alive = true;
    fetchLiveContent().then((live) => {
      if (!alive || !live) return;
      // 라이브 API가 더 많은(또는 같은) 작업물을 돌려줄 때만 반영
      if (live.projects.length >= (SNAPSHOT.projects?.length || 0)) {
        setProjects(live.projects);
        setUpdatedAt(live.updatedAt || new Date().toISOString());
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  const goHome = () => {
    if (normalizePath(window.location.pathname) === '/note') {
      window.history.pushState(null, '', '/');
    } else if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setRoute('home');
    window.scrollTo(0, 0);
  };

  if (route === 'note') {
    return <Note onBack={goHome} />;
  }

  return (
    <div className="min-h-screen bg-base text-ink">
      <Nav />
      <main>
        <Hero />
        <Profile projectCount={projects.length} />
        <Work projects={projects} updatedAt={updatedAt} />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
