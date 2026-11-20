import React from 'react';

interface StatsProps {
  className?: string;
}

export const Stats: React.FC<StatsProps> = ({ className = '' }) => {
  const stats = [
    {
      value: '5+ yrs',
      label: 'Production Engineering',
      detail: 'Mobile & backend systems',
    },
    {
      value: '<0.1%',
      label: '2G/3G Sync Failure Rate',
      detail: 'Cut from 40% via Go + Protobuf',
    },
    {
      value: 'iOS · Android',
      label: 'Flutter & Native Kotlin',
      detail: 'Cross-platform & Platform Channels',
    },
    {
      value: '3 Published',
      label: 'Play · Maven · Marketplace',
      detail: 'BomaPay, SpotX SDK & FlutCheck',
    },
  ];

  return (
    <div
      className={`grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-8 border-t border-slate-200/80 ${className}`}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col">
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight font-sans tabular-nums">
            {stat.value}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-1">
            {stat.label}
          </span>
          <span className="text-xs text-slate-500 mt-0.5 leading-snug">
            {stat.detail}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Stats;
