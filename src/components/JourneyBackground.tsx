import { useId } from 'react';

const base = `${import.meta.env.BASE_URL}animations/ken/`;
const countries = ['japan', 'italy', 'ireland'];
const overlapRatio = 0.18;

export function getJourneyLayout(width: number, height: number) {
  // Source artwork is 2896 × 724 (4:1). Keep its native proportions.
  const sceneWidth = Math.max(width * 1.5, height * 4);
  const overlap = sceneWidth * overlapRatio;
  const step = sceneWidth - overlap;
  return { sceneWidth, overlap, step, worldWidth: sceneWidth + 2 * step };
}

export default function JourneyBackground() {
  const id = useId();
  // Normalised coordinates: each country is 100 units wide.
  const step = 100 * (1 - overlapRatio);
  return (
    <svg className="kj-background" viewBox={`0 0 ${100 + 2 * step} 25`}
      preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fade`} x1="0%" x2="100%" y1="0%" y2="0%">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="100%" stopColor="white" />
        </linearGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="25">
          <rect width="18" height="25" fill={`url(#${id}-fade)`} />
          <rect x="18" width="82" height="25" fill="white" />
        </mask>
      </defs>
      {countries.map((country, index) => (
        <g key={country} transform={`translate(${index * step} 0)`}>
          <image href={`${base}${country}.webp`} width="100" height="25"
            preserveAspectRatio="xMidYMax meet"
            mask={index ? `url(#${id}-mask)` : undefined} />
        </g>
      ))}
    </svg>
  );
}
