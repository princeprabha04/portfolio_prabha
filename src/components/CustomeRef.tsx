import { useEffect, useRef, useState } from "react"

export const useInView = (threshold: number = 0.15) => {
   const ref = useRef<HTMLElement | null>(null);
   const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
   return [ref, inView] as const;
}