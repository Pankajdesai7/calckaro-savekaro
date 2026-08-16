"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type StaggeredRevealProps = {
  children: ReactNode[];
  className?: string;
  staggerMs?: number;
};

const StaggeredReveal = ({
  children,
  className = "",
  staggerMs = 120,
}: StaggeredRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children.map((child, index) => (
        <div
          key={index}
          className={`transition-all duration-500 ease-out ${
            visible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-10 scale-95 opacity-0"
          }`}
          style={{ transitionDelay: visible ? `${index * staggerMs}ms` : "0ms" }}
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default StaggeredReveal;
