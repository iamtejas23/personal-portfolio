import React, { useEffect, useRef } from 'react';
import { showToast } from '../Toast/Toast';
import './AmbientFX.css';

const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

const AmbientFX = () => {
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    };

    let keys = [];
    let timer;
    const onKey = (e) => {
      keys = [...keys, e.key].slice(-CODE.length);
      if (CODE.every((k, i) => keys[i] === k)) {
        document.body.classList.add('root-access');
        showToast('Root access granted');
        timer = setTimeout(() => document.body.classList.remove('root-access'), 2400);
        keys = [];
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />;
};

export default AmbientFX;
