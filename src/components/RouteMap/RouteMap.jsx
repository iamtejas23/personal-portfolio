import React, { useEffect, useRef } from 'react';
import './RouteMap.css';

/** A pipeline drawn as a train route. Runs once when it scrolls into view, and again on hover. */
const RouteMap = ({ stops, label }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('run');
      observer.disconnect();
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const replay = () => {
    const animations = ref.current?.getAnimations?.({ subtree: true }) || [];
    if (animations.some((a) => a.playState === 'running')) return;
    ref.current?.classList.remove('run');
    void ref.current?.offsetWidth;
    ref.current?.classList.add('run');
  };

  return (
    <ol ref={ref} className="route" style={{ '--n': stops.length }} aria-label={label} onMouseEnter={replay}>
      {stops.map(({ icon: Icon, color, name, does }, i) => (
        <li key={name} className="route-stop" style={{ '--i': i }}>
          <span className="route-node"><Icon style={{ color }} aria-hidden="true" /></span>
          <span className="route-text">
            <strong>{name}</strong>
            <span>{does}</span>
          </span>
        </li>
      ))}
    </ol>
  );
};

export default RouteMap;
