import React, { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

export function Reveal({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.08 });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function AnimatedCounter({ target, suffix = '' }) {
  const numeric = parseInt(String(target).replace(/[^0-9]/g, ''), 10) || 0;
  const [ref, inView] = useInView({ threshold: 0.2 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || numeric === 0) return undefined;
    let frame = 0;
    const totalFrames = 36;
    const timer = setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setCount(Math.round(numeric * progress));
      if (frame >= totalFrames) {
        setCount(numeric);
        clearInterval(timer);
      }
    }, 24);
    return () => clearInterval(timer);
  }, [inView, numeric]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}
