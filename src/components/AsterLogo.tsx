const FLOWER_CY = 22;
const OUTER_PETAL_ANGLES = Array.from({length: 14}, (_, i) =>
  Number(((i * 360) / 14 + 360 / 28).toFixed(2)),
);
const INNER_PETAL_ANGLES = Array.from({length: 14}, (_, i) =>
  Number(((i * 360) / 14).toFixed(2)),
).filter((deg) => Math.abs(deg - 180) > 1);

export function AsterFlowerMark({className = 'w-7 h-7'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Botanical stem emerging smoothly beneath the flower head */}
      <path
        d="M32 37.6 C31.0 43.2 32.6 50.8 31.4 58.8"
        stroke="currentColor"
        strokeWidth="2.35"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left & right sinuous botanical Aster leaves */}
      <path
        d="M31.6 52.8 C24.0 52.4 18.6 47.2 16.5 39.8 C21.8 41.2 26.8 45.6 31.6 52.8 Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M31.9 47.0 C39.6 46.2 45.4 41.4 47.6 34.4 C42.4 35.8 36.6 40.4 31.9 47.0 Z"
        fill="currentColor"
        opacity="0.92"
      />
      {/* Outer ring of 14 rounded Aster ray petals */}
      {OUTER_PETAL_ANGLES.map((deg) => (
        <path
          key={`outer-${deg}`}
          d="M32 4.20 C33.72 4.20 33.93 7.11 32.54 14.60 Q32 15.30 31.46 14.60 C30.07 7.11 30.28 4.20 32 4.20 Z"
          fill="currentColor"
          transform={`rotate(${deg} 32 ${FLOWER_CY})`}
        />
      ))}
      {/* Inner staggered row of shorter botanical ray petals */}
      {INNER_PETAL_ANGLES.map((deg) => (
        <path
          key={`inner-${deg}`}
          d="M32 9.72 C33.00 9.72 33.12 11.40 32.36 15.71 Q32 16.41 31.64 15.71 C30.88 11.40 31.00 9.72 32 9.72 Z"
          fill="currentColor"
          opacity="0.54"
          transform={`rotate(${deg} 32 ${FLOWER_CY})`}
        />
      ))}
      {/* Open disc floret core */}
      <circle cx="32" cy={FLOWER_CY} r="3.2" stroke="currentColor" strokeWidth="1.65" fill="none" />
    </svg>
  );
}

export function AsterWordmark({className = 'text-sm'}: {className?: string}) {
  return (
    <span
      aria-label="AOOSTAR"
      className={`font-display font-bold tracking-[0.06em] uppercase leading-none select-none ${className}`}
    >
      AOOSTAR
    </span>
  );
}

export function AsterBrandLockup({size = 'md'}: {size?: 'sm' | 'md' | 'lg'}) {
  const boxCls =
    size === 'lg'
      ? 'w-12 h-12 rounded-xl'
      : size === 'sm'
        ? 'w-7 h-7 rounded-lg'
        : 'w-8 h-8 rounded-lg';
  const markCls = size === 'lg' ? 'w-8 h-8' : size === 'sm' ? 'w-5 h-5' : 'w-5.5 h-5.5';
  const wordCls = size === 'lg' ? 'text-lg' : 'text-sm';

  return (
    <span className="inline-flex items-center gap-2.5 text-slate-950 dark:text-white">
      <span
        className={`${boxCls} bg-slate-950 text-white dark:bg-white dark:text-slate-950 flex items-center justify-center shrink-0 shadow-xs`}
      >
        <AsterFlowerMark className={markCls} />
      </span>
      <span className="inline-flex items-baseline gap-1.5">
        <AsterWordmark className={wordCls} />
        <span
          className={`font-display font-medium tracking-tight text-slate-500 dark:text-slate-400 ${
            size === 'lg' ? 'text-sm' : 'text-xs'
          }`}
        >
          Design Studio
        </span>
      </span>
    </span>
  );
}
