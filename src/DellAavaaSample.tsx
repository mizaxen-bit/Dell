import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type DellAavaaSampleProps = {
  title: string;
  subtitle: string;
};

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

// A small paper flower made of ellipses; blooms with `scale`.
const Flower: React.FC<{x: number; y: number; scale: number; color: string}> = ({
  x,
  y,
  scale,
  color,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {[0, 72, 144, 216, 288].map((deg) => (
      <ellipse
        key={deg}
        cx="0"
        cy="-26"
        rx="17"
        ry="30"
        fill={color}
        opacity="0.92"
        transform={`rotate(${deg})`}
      />
    ))}
    <circle r="13" fill="#e9b44c" />
  </g>
);

export const DellAavaaSample: React.FC<DellAavaaSampleProps> = ({
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  // Gentle paper layers drifting in.
  const layerIn = spring({frame, fps, config: {damping: 200}, durationInFrames: 45});
  const heartIn = spring({
    frame: frame - 15,
    fps,
    config: {damping: 14, stiffness: 90},
    durationInFrames: 55,
  });
  // The two torn halves slowly come back together.
  const mend = interpolate(frame, [35, 125], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const gap = interpolate(mend, [0, 1], [46, 4]);
  const tilt = interpolate(mend, [0, 1], [7, 0]);
  // Golden stitches draw themselves along the tear.
  const stitch = interpolate(frame, [55, 145], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.quad),
  });
  const glow = interpolate(frame, [110, 165], [0, 1], clamp);
  const titleIn = interpolate(frame, [10, 40], [0, 1], clamp);
  const subtitleIn = interpolate(frame, [70, 105], [0, 1], clamp);
  const signatureIn = interpolate(frame, [130, 160], [0, 1], clamp);
  const progress = frame / durationInFrames;
  const breathe = 1 + Math.sin(frame / 22) * 0.012;

  const stitchPath =
    'M540 470 L512 560 L566 650 L516 745 L560 838 L528 925 L540 1010';

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #f7ead9 0%, #f3d9cf 42%, #d9e8e2 78%, #bcd8d2 100%)',
        fontFamily: "'Vazirmatn', 'Noto Sans Arabic', sans-serif",
        overflow: 'hidden',
      }}
    >
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0}}
      >
        <defs>
          <radialGradient id="sun" cx="50%" cy="38%" r="55%">
            <stop offset="0%" stopColor="#ffe9bd" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#ffd9a8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffd9a8" stopOpacity="0" />
          </radialGradient>
          <filter id="paperShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#7a4a3a" floodOpacity="0.28" />
          </filter>
        </defs>

        <rect width="1080" height="1920" fill="url(#sun)" />

        {/* Arched paper window */}
        <g
          opacity={layerIn}
          transform={`translate(0 ${interpolate(layerIn, [0, 1], [60, 0])})`}
          filter="url(#paperShadow)"
        >
          <path
            d="M190 1420 L190 620 Q190 300 540 300 Q890 300 890 620 L890 1420 Z"
            fill="#fdf6ea"
          />
          <path
            d="M235 1420 L235 640 Q235 350 540 350 Q845 350 845 640 L845 1420 Z"
            fill="#f6dfd2"
          />
          <circle cx="540" cy="640" r="215" fill="#ffe3ae" opacity="0.85" />
        </g>

        {/* Layered paper hills */}
        <path
          d="M0 1330 Q270 1210 540 1310 Q810 1410 1080 1280 L1080 1920 L0 1920 Z"
          fill="#a9c8bd"
          opacity={0.75 * layerIn}
        />
        <path
          d="M0 1450 Q300 1340 580 1430 Q850 1515 1080 1400 L1080 1920 L0 1920 Z"
          fill="#7fb3a8"
          opacity={0.8 * layerIn}
        />

        {/* Loose golden thread wandering across the scene */}
        <path
          d="M60 1180 C 260 1040, 330 1260, 520 1130 S 860 980, 1030 1100"
          fill="none"
          stroke="#d9a441"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="1400"
          strokeDashoffset={1400 * (1 - stitch)}
          opacity="0.75"
        />

        {/* Torn fabric heart, mending */}
        <g
          transform={`translate(540 760) scale(${heartIn * breathe})`}
          filter="url(#paperShadow)"
        >
          <circle r="330" fill="#ffdf9e" opacity={0.45 * glow} />
          {/* left half */}
          <g transform={`translate(${-gap} 0) rotate(${-tilt})`}>
            <path
              d="M0 -215 C -70 -300 -235 -285 -270 -150 C -300 -35 -190 120 0 265 L-28 170 L22 78 L-30 -12 L20 -105 L-26 -178 Z"
              fill="#c45b63"
            />
            <path
              d="M0 -215 C -70 -300 -235 -285 -270 -150 C -300 -35 -190 120 0 265 L-28 170 L22 78 L-30 -12 L20 -105 L-26 -178 Z"
              fill="none"
              stroke="#a5444e"
              strokeWidth="7"
              strokeDasharray="16 13"
              opacity="0.65"
            />
          </g>
          {/* right half */}
          <g transform={`translate(${gap} 0) rotate(${tilt})`}>
            <path
              d="M0 -215 C 70 -300 235 -285 270 -150 C 300 -35 190 120 0 265 L28 170 L-22 78 L30 -12 L-20 -105 L26 -178 Z"
              fill="#d97b7f"
            />
            <path
              d="M0 -215 C 70 -300 235 -285 270 -150 C 300 -35 190 120 0 265 L28 170 L-22 78 L30 -12 L-20 -105 L26 -178 Z"
              fill="none"
              stroke="#b85a60"
              strokeWidth="7"
              strokeDasharray="16 13"
              opacity="0.65"
            />
          </g>
          {/* golden stitches across the tear */}
          <g
            stroke="#f2c14e"
            strokeWidth="11"
            strokeLinecap="round"
            opacity={stitch}
          >
            {[-165, -75, 15, 105, 185].map((y, i) => {
              const local = interpolate(stitch, [i / 5, (i + 1) / 5], [0, 1], clamp);
              const w = 52 * local;
              return (
                <line
                  key={y}
                  x1={-w}
                  y1={y - 20 * local}
                  x2={w}
                  y2={y + 20 * local}
                />
              );
            })}
          </g>
          {/* needle with thread */}
          <g
            transform={`translate(${interpolate(stitch, [0, 1], [-90, 120])} ${interpolate(
              stitch,
              [0, 1],
              [-230, 240],
            )}) rotate(38)`}
            opacity={interpolate(frame, [50, 70, 150, 172], [0, 1, 1, 0], clamp)}
          >
            <ellipse rx="14" ry="72" fill="none" stroke="#8a8f98" strokeWidth="9" />
            <path d="M0 -60 C 70 -130 150 -90 205 -160" fill="none" stroke="#d9a441" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>

        {/* Flowers blooming on the mend */}
        <Flower x={300} y={1150} scale={interpolate(frame, [105, 145], [0, 1.15], clamp)} color="#e8a2b4" />
        <Flower x={790} y={1090} scale={interpolate(frame, [118, 158], [0, 0.95], clamp)} color="#f2c9a0" />
        <Flower x={660} y={1245} scale={interpolate(frame, [128, 168], [0, 0.8], clamp)} color="#b7d3c5" />
        <Flower x={405} y={1285} scale={interpolate(frame, [122, 162], [0, 0.7], clamp)} color="#e5b8c8" />

        {/* hidden reference path kept for future stitch variants */}
        <path d={stitchPath} fill="none" stroke="none" />
      </svg>

      {/* Title */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          top: 120,
          left: 70,
          right: 70,
          textAlign: 'center',
          color: '#5d3a36',
          fontSize: 88,
          fontWeight: 900,
          lineHeight: 1.45,
          whiteSpace: 'pre-line',
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [36, 0])}px)`,
          textShadow: '0 3px 0 rgba(255,250,240,0.7)',
        }}
      >
        {title}
      </div>

      {/* Subtitle band in the lower third, dell_aavaa style */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 215,
          opacity: subtitleIn,
          transform: `translateY(${interpolate(subtitleIn, [0, 1], [28, 0])}px)`,
        }}
      >
        <div
          style={{
            height: 5,
            width: `${progress * 100}%`,
            background: 'linear-gradient(90deg, #d9a441, #f2c14e)',
          }}
        />
        <div
          dir="rtl"
          style={{
            background: 'rgba(43, 32, 38, 0.62)',
            color: '#ffffff',
            textAlign: 'center',
            fontSize: 47,
            fontWeight: 700,
            lineHeight: 1.7,
            padding: '30px 64px 36px',
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Signature */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          bottom: 92,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#4c3a3a',
          fontSize: 38,
          fontWeight: 700,
          opacity: signatureIn,
        }}
      >
        رسانه دل‌آوا | <span dir="ltr">dell_aavaa</span>
      </div>
    </AbsoluteFill>
  );
};
