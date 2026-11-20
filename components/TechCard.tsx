import React from 'react';

interface TechCardProps {
  className?: string;
}

export const TechCard: React.FC<TechCardProps> = ({ className = '' }) => {
  return (
    <div
      style={{
        background: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(139, 92, 246, 0.16)',
        boxShadow: '0 15px 35px rgba(76, 29, 149, 0.08)',
      }}
      className={`rounded-2xl px-5 py-4 ${className}`}
    >
      <div className="flex items-center justify-between gap-4 mb-2.5">
        {/* Flutter Item */}
        <div className="flex items-center space-x-1.5 whitespace-nowrap">
          <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.314 0L2.3 12 6 15.7 21.684 0h-7.37z" fill="#47C5FB" />
            <path d="M14.314 11.072L7.857 17.53l6.457 6.47h7.37l-6.457-6.47 6.457-6.458h-7.37z" fill="#00569E" />
            <path d="M11.543 21.224l4.185-1.152-1.414-2.543-2.771 3.695z" fill="#00B5F8" />
          </svg>
          <span className="font-bold text-slate-900 text-sm">Flutter</span>
        </div>

        {/* Kotlin Item */}
        <div className="flex items-center space-x-1.5 whitespace-nowrap">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient id="kotlinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7F52FF" />
                <stop offset="50%" stopColor="#C711E1" />
                <stop offset="100%" stopColor="#E4485D" />
              </linearGradient>
            </defs>
            <path d="M24 24H0V0h24L12 12z" fill="url(#kotlinGrad)" />
          </svg>
          <span className="font-bold text-slate-900 text-sm">Kotlin</span>
        </div>

        {/* Go Item */}
        <div className="flex items-center space-x-1.5 whitespace-nowrap">
          <div className="flex items-center font-black text-[13px] tracking-tighter text-[#00ACD7] leading-none select-none">
            <svg className="w-5 h-3.5 mr-0.5" viewBox="0 0 24 14" fill="currentColor" aria-hidden="true">
              <path d="M0 2h7v2H0V2zm2 4h6v2H2V6zm3 4h4v2H5v-2z" opacity="0.85" />
              <path d="M12 0c-3.3 0-6 2.7-6 6s2.7 6 6 6c1.9 0 3.6-.9 4.7-2.3l-1.8-1.4c-.7.9-1.8 1.5-2.9 1.5-2.2 0-4-1.8-4-4s1.8-4 4-4c1.6 0 3 1 3.6 2.4h-3.6v2.2h6.2C18 2.8 15.3 0 12 0z" />
            </svg>
            <span className="text-slate-900 font-bold text-sm ml-0.5">Go</span>
          </div>
        </div>
      </div>

      {/* Categories Row */}
      <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 pt-2 border-t border-slate-200/70 whitespace-nowrap">
        <span>Android &amp; iOS</span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span>Native SDKs</span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span>Go Backends</span>
      </div>
    </div>
  );
};

export default TechCard;
