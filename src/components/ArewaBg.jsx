// Arewa geometric pattern — inspired by the diamond-grid and nested-square motifs
// seen in traditional Hausa wall art and embroidery (zane da zane)
export default function ArewaBorder({ style = {} }) {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", width: "100%", height: 10, ...style }}
      viewBox="0 0 400 10"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="arewa-border" x="0" y="0" width="20" height="10" patternUnits="userSpaceOnUse">
          {/* Diamond outline — core Arewa motif */}
          <polygon points="10,1 19,5 10,9 1,5" fill="none" stroke="#C85A00" strokeWidth="0.8" />
          {/* Inner diamond */}
          <polygon points="10,3 15,5 10,7 5,5" fill="#1A7A2E" opacity="0.5" />
          {/* Corner dots */}
          <circle cx="0" cy="5" r="1" fill="#C85A00" opacity="0.6" />
          <circle cx="20" cy="5" r="1" fill="#C85A00" opacity="0.6" />
        </pattern>
      </defs>
      <rect width="400" height="10" fill="url(#arewa-border)" />
    </svg>
  );
}

// Subtle header background pattern — very restrained, just enough
export function ArewaBg({ opacity = 0.07 }) {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <defs>
        <pattern id="arewa-bg" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          {/* Nested diamonds — the signature Arewa grid */}
          <polygon points="20,2 38,20 20,38 2,20" fill="none" stroke="white" strokeWidth="0.7" opacity={opacity} />
          <polygon points="20,9 31,20 20,31 9,20" fill="none" stroke="white" strokeWidth="0.5" opacity={opacity} />
          {/* Small center diamond */}
          <polygon points="20,16 24,20 20,24 16,20" fill="white" opacity={opacity * 0.8} />
          {/* Cross-hatch lines between diamonds */}
          <line x1="0" y1="0" x2="0" y2="40" stroke="white" strokeWidth="0.3" opacity={opacity * 0.5} />
          <line x1="0" y1="0" x2="40" y2="0" stroke="white" strokeWidth="0.3" opacity={opacity * 0.5} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#arewa-bg)" />
    </svg>
  );
}
