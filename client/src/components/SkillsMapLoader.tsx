import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const Skills3DScene = lazy(() => import('./Skills3DScene'));

export default function SkillsMapLoader({ reducedMotion }: { reducedMotion: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const target = container.current;
    if (!target) return;

    if (!('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '180px' },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="skills-map" aria-hidden="true">
      {nearViewport ? (
        <Suspense fallback={<div className="skill-map-fallback">Loading the 3D technology map…</div>}>
          <Skills3DScene reducedMotion={reducedMotion} />
        </Suspense>
      ) : (
        <div className="skill-map-fallback">The 3D technology map appears as you scroll here.</div>
      )}
    </div>
  );
}
