interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
  pauseOnHover?: boolean;
  className?: string;
}

export function Marquee({ 
  children, 
  speed = 30, 
  pauseOnHover = true,
  className = '' 
}: MarqueeProps) {
  return (
    <div 
      className={`flex overflow-hidden select-none ${pauseOnHover ? 'hover:[&>div]:pause' : ''} ${className}`}
      style={{ 
        maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)'
      }}
    >
      <div 
        className="flex shrink-0 gap-8 items-center"
        style={{ animation: `marquee ${speed}s linear infinite` }}
      >
        {children}
        {children}
      </div>
      <div 
        className="flex shrink-0 gap-8 items-center"
        style={{ animation: `marquee ${speed}s linear infinite` }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
