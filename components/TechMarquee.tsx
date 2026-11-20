import React from 'react';

interface TechItem {
  name: string;
  icon: React.ReactNode;
}

const TECH_STACK: TechItem[] = [
  {
    name: 'Flutter',
    icon: (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.314 0L2.3 12 6 15.7 21.684 0h-7.37z" fill="#47C5FB" />
        <path d="M14.314 11.072L7.857 17.53l6.457 6.47h7.37l-6.457-6.47 6.457-6.458h-7.37z" fill="#00569E" />
        <path d="M11.543 21.224l4.185-1.152-1.414-2.543-2.771 3.695z" fill="#00B5F8" />
      </svg>
    ),
  },
  {
    name: 'Kotlin',
    icon: (
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id="marqueeKotlinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7F52FF" />
            <stop offset="50%" stopColor="#C711E1" />
            <stop offset="100%" stopColor="#E4485D" />
          </linearGradient>
        </defs>
        <path d="M24 24H0V0h24L12 12z" fill="url(#marqueeKotlinGrad)" />
      </svg>
    ),
  },
  {
    name: 'Go (Golang)',
    icon: (
      <svg className="w-6 h-4 shrink-0 text-[#00ACD7]" viewBox="0 0 24 14" fill="currentColor" aria-hidden="true">
        <path d="M0 2h7v2H0V2zm2 4h6v2H2V6zm3 4h4v2H5v-2z" opacity="0.85" />
        <path d="M12 0c-3.3 0-6 2.7-6 6s2.7 6 6 6c1.9 0 3.6-.9 4.7-2.3l-1.8-1.4c-.7.9-1.8 1.5-2.9 1.5-2.2 0-4-1.8-4-4s1.8-4 4-4c1.6 0 3 1 3.6 2.4h-3.6v2.2h6.2C18 2.8 15.3 0 12 0z" />
      </svg>
    ),
  },
  {
    name: 'Dart',
    icon: (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895z" fill="#0175C2" />
        <path d="M4.105 4.105h11.053c.593 0 1.244.19 1.684.632L24 11.895v7.842h-4.263V24h-9.948l-5.684-5.684V4.105z" fill="#13B9FD" opacity="0.85" />
      </svg>
    ),
  },
  {
    name: 'Jetpack Compose',
    icon: (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="#4285F4" strokeWidth="2" />
        <polygon points="12,6.5 17,9.5 17,14.5 12,17.5 7,14.5 7,9.5" fill="#3DDC84" />
      </svg>
    ),
  },
  {
    name: 'Android',
    icon: (
      <svg className="w-5 h-5 shrink-0 text-[#3DDC84]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-1.0003s.4482-1.0003 1.0003-1.0003c.5511 0 .9993.4486.9993 1.0003.001 1.0003-.4492 1.0003-1.0003 1.0003m-11.046 0c-.5511 0-.9993-.4486-.9993-1.0003s.4482-1.0003 1.0003-1.0003c.5511 0 .9993.4486.9993 1.0003 0 1.0003-.4482 1.0003-1.0003 1.0003m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.411 13.8553 8.125 12 8.125s-3.5902.286-5.1368.8247L4.8409 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
      </svg>
    ),
  },
  {
    name: 'iOS',
    icon: (
      <svg className="w-4 h-5 shrink-0 text-slate-800" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.69-.83 1.15-1.99 1.02-3.15-.99.04-2.19.66-2.9 1.49-.63.73-1.19 1.91-1.04 3.04 1.11.09 2.23-.56 2.92-1.38z" />
      </svg>
    ),
  },
  {
    name: 'gRPC & Protobuf',
    icon: (
      <svg className="w-5 h-5 shrink-0 text-[#244C5A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 12h16" />
        <path d="m14 6 6 6-6 6" />
        <path d="m10 18-6-6 6-6" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    icon: (
      <svg className="w-5 h-5 shrink-0 text-[#336791]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <ellipse cx="12" cy="5.5" rx="8" ry="3.5" />
        <path d="M4 5.5v13c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5v-13" />
        <path d="M4 12c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5" />
      </svg>
    ),
  },
  {
    name: 'Redis',
    icon: (
      <svg className="w-5 h-5 shrink-0 text-[#DC382D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 3 22 8 12 13 2 8 12 3" />
        <polyline points="2 13 12 18 22 13" />
        <polyline points="2 18 12 23 22 18" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    icon: (
      <svg className="w-5 h-5 shrink-0 text-[#2496ED]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.98 11.08h2.12v-2.1h-2.12v2.1zm-2.9 0h2.12v-2.1h-2.12v2.1zm-2.92 0h2.12v-2.1H8.16v2.1zm-2.9 0h2.12v-2.1H5.26v2.1zm2.9-2.88h2.12v-2.1H8.16v2.1zm2.92 0h2.12v-2.1h-2.12v2.1zm2.9 0h2.12v-2.1h-2.12v2.1zm-2.9-2.88h2.12V3.2h-2.12v2.12zm11.66 6.42c-.52-.34-1.7-.46-2.62-.3-.12-.88-.6-1.66-1.48-2.24l-.5-.34-.34.5c-.44.66-.56 1.76-.24 2.6-.32.18-.94.42-1.76.4H1.08c-.2 1.24-.02 4.1 1.94 6.26 1.56 1.72 3.88 2.6 6.9 2.6 6.56 0 11.4-3.02 13.68-8.52.9.02 2.84.02 3.84-1.9l.18-.36-.98-.7z" />
      </svg>
    ),
  },
  {
    name: 'Firebase',
    icon: (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.5 19.2 7.4 3.4c.1-.6.9-.7 1.2-.2l2.9 5.5 3-3.1c.4-.4 1.1-.2 1.2.4l3.8 13.2-7.5 4.2-7.5-4.2z" fill="#FFA000" />
        <path d="M12 23.4 19.5 19.2 16.4 8.5 12 23.4z" fill="#FFCA28" />
      </svg>
    ),
  },
];

export const TechMarquee: React.FC = () => {
  return (
    <section
      aria-label="Core technology stack"
      className="py-6 sm:py-7 bg-white border-t border-slate-200/70 overflow-hidden select-none"
    >
      <div className="marquee-container relative w-full overflow-hidden">
        {/* Soft left/right gradient edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-white via-white/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-white via-white/85 to-transparent"
        />

        {/* Seamless 2-track marquee loop */}
        <div className="animate-marquee items-center">
          {[0, 1].map((trackIdx) => (
            <div
              key={trackIdx}
              aria-hidden={trackIdx === 1}
              className="flex items-center shrink-0"
            >
              {TECH_STACK.map((tech) => (
                <div
                  key={`${trackIdx}-${tech.name}`}
                  className="inline-flex items-center gap-2.5 pr-8 sm:pr-11 whitespace-nowrap shrink-0 text-slate-700 hover:text-slate-950 transition-colors"
                >
                  {tech.icon}
                  <span className="text-sm sm:text-[15px] font-bold tracking-tight">
                    {tech.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-5 sm:ml-8 text-slate-300 font-normal"
                  >
                    ·
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;
