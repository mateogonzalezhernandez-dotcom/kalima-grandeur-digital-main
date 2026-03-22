import { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: 'fade-up' | 'fade-in' | 'slide-in' | 'slide-in-right' | 'scale-in';
  delay?: number;
}

export function AnimatedSection({
  children,
  className,
  animation = 'fade-up',
  delay = 0,
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.05 });

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : getInitialState(animation),
        className
      )}
      style={{ 
        transitionDelay: `${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function getInitialState(animation: string): string {
  switch (animation) {
    case 'fade-up':
      return 'opacity-0 translate-y-12';
    case 'fade-in':
      return 'opacity-0';
    case 'slide-in':
      return 'opacity-0 -translate-x-12';
    case 'slide-in-right':
      return 'opacity-0 translate-x-12';
    case 'scale-in':
      return 'opacity-0 scale-95';
    default:
      return 'opacity-0 translate-y-12';
  }
}
