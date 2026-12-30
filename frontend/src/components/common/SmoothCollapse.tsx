import React, { useEffect, useState } from 'react';

export interface SmoothCollapseProps {
  isOpen: boolean;
  children: React.ReactNode;
  className?: string;
  durationMs?: number;
}

export const SmoothCollapse: React.FC<SmoothCollapseProps> = ({
  isOpen,
  children,
  className = '',
  durationMs = 350,
}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isExpandedVisual, setIsExpandedVisual] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      let frame2 = 0;
      const frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          setIsExpandedVisual(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(frame1);
        if (frame2) {
          window.cancelAnimationFrame(frame2);
        }
      };
    }

    setIsExpandedVisual(false);
    const timer = window.setTimeout(() => {
      setShouldRender(false);
    }, durationMs);
    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen, durationMs]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      className={`grid transition-[grid-template-rows] motion-reduce:transition-none ${
        isExpandedVisual ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      } ${className}`}
      style={{
        transitionDuration: `${durationMs}ms`,
        transitionTimingFunction: 'ease',
      }}
      aria-hidden={!isOpen}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && !isOpen) {
          setShouldRender(false);
        }
      }}
    >
      <div className="overflow-hidden min-h-0">{children}</div>
    </div>
  );
};
