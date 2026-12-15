export function KeyOrnament() {
  return (
    <svg
      className="key"
      viewBox="0 0 136 30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M0 15h36m64 0h36" strokeWidth="1" />
      <path d="M62 13.5C66 8 61 3 56 6c-4-6-11-1-9 4-6 1-6 9 0 10-2 5 5 10 9 4 5 3 10-2 6-7.5h29v4h-4v-2h-3v3h-4v-6m-18-2h31v3h-3" />
      <path d="M67 11.5v7m3-7v7M54 10c-2 0-3 2-3 3-4 0-4 4 0 4 0 4 6 4 6 0 4 0 4-4 0-4 0-2-1-3-3-3z" />
    </svg>
  );
}

export function Documents() {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      <path d="M36 46H10V4h27l9 9v14M36 4v10h10M6 9H4v43h26" />
      <path d="M16 15h12M16 21h23M16 27h15M16 33h10M16 39h10" />
      <g className="brass">
        <path d="m37 45-4 11 6-3 3 4 2-9 3 9 3-4 6 3-5-12" />
        <path d="m44 27 3 2 4 .5 1.5 3.5 2 3-1 4 .1 3-3.6 2-2 2-4-1-4 1-2-2-3.6-2 .1-3-1-4 2-3 1.5-3.5 4-.5z" />
        <circle cx="44" cy="37.5" r="6" />
      </g>
    </svg>
  );
}

export function Landmark() {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      <path d="M3 18 30 4l27 14v3H3zM7 24h46M7 48h46M5 52h50M2 56h56" />
      <path className="brass" d="m14 17 16-8 16 8z" />
      <circle className="brass" cx="30" cy="14" r="1" />
      {[10, 22, 34, 46].map((x) => (
        <path key={x} d={`M${x - 1} 27h6m-5 0v18h4V27m-5 18h6`} />
      ))}
    </svg>
  );
}

export function Quill() {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      <path d="M14 45 43 15M21 37q-1-17 12-24l-1 6 6-9q6-4 18-7-2 12-9 21l-8 2 5 2q-10 10-23 9Z" />
      <path d="M26 32q-1-4 1-9m4 4 6-10M30 29l7-1m0-7 7-2" />
      <path
        className="brass"
        d="M5 49c4-10 20-8 14-1C12 56 3 59 4 54c1-4 26-14 24-9-1 3-9 11-3 8l11-7-2 5c6-4 5-1 10-1l11-2"
      />
    </svg>
  );
}
