/**
 * G Techno SVG Logo — crisp at any size.
 *
 * ➡  To use your own real logo, replace this entire component with:
 *       <Image src="/images/gtechno-logo.png" ... />
 *    and drop the file into  public/images/gtechno-logo.png
 */
export default function GtechnoLogo({ size = 72 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="G Techno logo"
    >
      {/* Outer rounded square */}
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="28"
        fill="#f97316"
      />
      {/* Inner glow */}
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="28"
        fill="url(#lg)"
      />
      {/* Circuit line decorations */}
      <line x1="20" y1="96" x2="40" y2="96" stroke="#fff" strokeWidth="2" opacity="0.25" strokeLinecap="round" />
      <line x1="40" y1="96" x2="40" y2="84" stroke="#fff" strokeWidth="2" opacity="0.25" strokeLinecap="round" />
      <circle cx="40" cy="84" r="2.5" fill="#fff" opacity="0.3" />

      <line x1="100" y1="24" x2="80" y2="24" stroke="#fff" strokeWidth="2" opacity="0.25" strokeLinecap="round" />
      <line x1="80" y1="24" x2="80" y2="36" stroke="#fff" strokeWidth="2" opacity="0.25" strokeLinecap="round" />
      <circle cx="80" cy="36" r="2.5" fill="#fff" opacity="0.3" />

      {/* Bold letter G */}
      <text
        x="60"
        y="78"
        textAnchor="middle"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="68"
        fill="white"
        letterSpacing="-2"
      >
        G
      </text>

      <defs>
        <linearGradient id="lg" x1="60" y1="4" x2="60" y2="116" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#000" stopOpacity="0.15" />
        </linearGradient>
      </defs>
    </svg>
  );
}
