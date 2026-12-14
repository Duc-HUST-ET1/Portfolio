import { useEffect, useRef } from 'react';

export function ReadingProgress() {
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame: number | undefined;
    const update = () => {
      frame = undefined;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      if (fill.current) fill.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      if (frame === undefined) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return <div className="reading-progress" aria-hidden="true"><span className="reading-progress-fill" ref={fill} /></div>;
}
