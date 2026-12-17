import React from 'react';

// CodeBoomz "pulse brackets" mark: < > drawn in dots that grow toward the points.
const LEFT = [[13, 4.5, 2.4], [9, 10.2, 3], [4, 16, 3.8], [9, 21.8, 3], [13, 27.5, 2.4]];
const DOTS = [...LEFT, ...LEFT.map(([x, y, r]) => [46 - x, y, r])];

export function LogoMark({ color = '#1650e6', height = 26 }) {
  return (
    <svg className="cb-logo-mark" viewBox="0 0 46 32" height={height} width={(height * 46) / 32}
      aria-hidden="true" focusable="false">
      <g fill={color}>
        {DOTS.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />)}
      </g>
    </svg>
  );
}

/** Mark + wordmark. `light` for dark backgrounds (footer). */
export default function Logo({ light = false, height = 26 }) {
  return (
    <>
      <LogoMark color={light ? '#6f95ff' : '#1650e6'} height={height} />
      <span className="cb-wordmark">CodeBoomz</span>
    </>
  );
}
