export function WebGLFallback() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070510]"
      aria-hidden="true"
    >
      {/* Atmospheric twilight fallback gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 15%, rgba(124, 58, 237, 0.32), transparent 70%), radial-gradient(ellipse 65% 45% at 20% 80%, rgba(56, 189, 248, 0.16), transparent 65%), linear-gradient(180deg, #070510 0%, #120b2c 55%, #070510 100%)',
        }}
      />

      {/* Stylized vector mountain silhouettes as fallback */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-[44vh] w-full opacity-55"
      >
        <path
          d="M0,320 L180,190 L340,260 L540,120 L740,250 L940,145 L1150,240 L1320,165 L1440,220 L1440,420 L0,420 Z"
          fill="#1b1140"
        />
        <path
          d="M0,360 L220,250 L430,315 L660,210 L880,305 L1080,220 L1290,295 L1440,250 L1440,420 L0,420 Z"
          fill="#0f0926"
        />
      </svg>
    </div>
  );
}
