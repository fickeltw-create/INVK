import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-base ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

interface PillButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'outlineLight' | 'outlineDark' | 'white';
  className?: string;
}

/**
 * Signature Conscellence pill button with uppercase bold label and circular arrow disc.
 */
export function PillButton({
  children,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  variant = 'primary',
  className = '',
}: PillButtonProps) {
  const styles: Record<NonNullable<PillButtonProps['variant']>, { wrap: string; disc: string }> = {
    primary: {
      wrap: 'bg-[#0B1BFF] text-white hover:bg-[#0714CC] border border-transparent shadow-[0_12px_28px_-10px_rgba(11,27,255,0.48)]',
      disc: 'bg-white text-[#0B1BFF]',
    },
    white: {
      wrap: 'bg-white text-[#0E1629] hover:bg-[#EEF2FF] border border-transparent',
      disc: 'bg-[#0B1BFF] text-white',
    },
    outlineLight: {
      wrap: 'bg-transparent text-white border border-white/60 hover:bg-white hover:text-[#0E1629]',
      disc: 'bg-white text-[#0E1629]',
    },
    outlineDark: {
      wrap: 'bg-transparent text-[#0E1629] border border-[#0E1629]/25 hover:border-[#0B1BFF] hover:text-[#0B1BFF]',
      disc: 'bg-[#0B1BFF] text-white',
    },
  };

  const chosen = styles[variant];
  const baseClass = `group inline-flex items-center justify-between gap-4 rounded-full pl-6 pr-2 py-2 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1BFF] cursor-pointer ${chosen.wrap} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${chosen.disc}`}
      >
        <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={baseClass}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {inner}
    </button>
  );
}
