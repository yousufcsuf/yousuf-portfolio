import portrait from "@/public/yousuf-cutout.png";

const panels = [
  { x: 155, y: 75 },
  { x: 254, y: 19 },
  { x: 353, y: 119 },
  { x: 452, y: 0 },
  { x: 551, y: 94 },
  { x: 650, y: 44 },
  { x: 749, y: 131 },
] as const;

export function AboutPortrait() {
  return (
    <svg className="about-profile-artwork" viewBox="0 0 1000 625" role="img" aria-labelledby="portrait-title" preserveAspectRatio="xMidYMid slice">
      <title id="portrait-title">Yousuf’s portrait divided into seven textured panels with forest-green gaps.</title>
      <defs>
        <filter id="portrait-stone" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.025 0.04" numOctaves="4" seed="12" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 .08 .46  0 0 0 .10 .48  0 0 0 .08 .44  0 0 0 1 0" result="stone" />
          <feBlend in="SourceGraphic" in2="stone" mode="soft-light" />
        </filter>
        <linearGradient id="portrait-panel-light">
          <stop stopColor="#28685a" stopOpacity=".08" />
          <stop offset=".55" stopColor="#e8decc" stopOpacity=".02" />
          <stop offset="1" stopColor="#f5f0e7" stopOpacity=".25" />
        </linearGradient>
        <linearGradient id="portrait-bottom" x2="0" y2="1">
          <stop offset=".92" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </linearGradient>
        <mask id="portrait-bottom-mask"><rect width="1000" height="625" fill="url(#portrait-bottom)" /></mask>
        {panels.map(({ x, y }, index) => <clipPath key={index} id={`portrait-slice-${index}`}><rect x={x} y={y} width="95" height={625 - y} rx="3" /></clipPath>)}
      </defs>
      <g mask="url(#portrait-bottom-mask)">
        {panels.map(({ x, y }, index) => (
          <g key={index} clipPath={`url(#portrait-slice-${index})`}>
            <rect x={x} y={y} width="95" height={625 - y} fill="#d2e0d4" filter="url(#portrait-stone)" />
            <image href={portrait.src} x="205" y="175" width="590" height="590" preserveAspectRatio="xMidYMid meet" />
            <rect x={x} y={y} width="95" height={625 - y} fill="url(#portrait-panel-light)" />
            <rect x={x + 0.5} y={y + 0.5} width="94" height={625 - y} rx="3" fill="none" stroke="#28685a" strokeOpacity=".16" />
          </g>
        ))}
      </g>
    </svg>
  );
}
