import { useEffect, useState } from 'react';
import About from './components/About';
import CareerTools from './components/CareerTools';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Performance from './components/Performance';
import Proof from './components/Proof';
import Services from './components/Services';
import Work from './components/Work';
import snapshot from './data/projectsSnapshot.json';
import { fetchLiveContent } from './lib/projects';
import type { ContentSnapshot, Project } from './types';

const SNAPSHOT = snapshot as unknown as ContentSnapshot;

export default function App() {
  const [projects, setProjects] = useState<Project[]>(SNAPSHOT.projects || []);
  const [updatedAt, setUpdatedAt] = useState<string | undefined>(SNAPSHOT.updatedAt);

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

  return (
    <div className="min-h-screen bg-base text-ink">
      <Nav />
      <main>
        <Hero projects={projects} />
        <Proof projects={projects} />
        <Work projects={projects} updatedAt={updatedAt} />
        <Performance />
        <CareerTools projects={projects} />
        <Services />
        <About />
      </main>
      <Footer />
    </div>
  );
}
