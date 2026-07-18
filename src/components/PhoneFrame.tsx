// Realistic iPhone frame — accurate 9:19.5 ratio, squircle corners, side buttons,
// Dynamic Island, and home indicator. Ported from Maruf portfolio PhoneFrame.jsx.
interface PhoneFrameProps {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
}

export default function PhoneFrame({ src, alt, eager = false, className = "" }: PhoneFrameProps) {
  return (
    <div className={"relative w-full " + className}>
      {/* No side-button gutters needed — buttons are hidden in carousel context */}
      <div className="relative" style={{ aspectRatio: "9 / 19.5" }}>

        {/* Side buttons — DOM-first so the phone frame overlaps their inner edge */}

        {/* Action button — left, near top (hidden in carousel context) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            left: "-6.8%", top: "14%",
            width: "7.2%", height: "4.2%",
            borderRadius: "3px 1px 1px 3px",
            background: "linear-gradient(to right, #1e1e22, #3c3c40)",
            boxShadow: "-1px 0 3px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.35)",
            opacity: 0,
          }}
        />
        {/* Volume Up */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            left: "-6.8%", top: "21.5%",
            width: "7.2%", height: "7.8%",
            borderRadius: "3px 1px 1px 3px",
            background: "linear-gradient(to right, #1e1e22, #3c3c40)",
            boxShadow: "-1px 0 3px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.35)",
            opacity: 0,
          }}
        />
        {/* Volume Down */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            left: "-6.8%", top: "31%",
            width: "7.2%", height: "7.8%",
            borderRadius: "3px 1px 1px 3px",
            background: "linear-gradient(to right, #1e1e22, #3c3c40)",
            boxShadow: "-1px 0 3px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.35)",
            opacity: 0,
          }}
        />

        {/* Power / Side button — right (hidden in carousel context) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            right: "-6.8%", top: "22%",
            width: "7.2%", height: "11.5%",
            borderRadius: "1px 3px 3px 1px",
            background: "linear-gradient(to left, #1e1e22, #3c3c40)",
            boxShadow: "1px 0 3px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.35)",
            opacity: 0,
          }}
        />

        {/* Device outer frame — sits above button inner edges */}
        <div
          className="absolute inset-0"
          style={{
            borderRadius: "14% / 6.5%",
            background: "linear-gradient(170deg, #4e4e52 0%, #3c3c3e 28%, #2c2c2e 64%, #1c1c1e 100%)",
            boxShadow:
              "0 28px 56px -14px rgba(0,0,0,0.88), " +
              "0 0 0 0.5px rgba(255,255,255,0.1), " +
              "inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        />

        {/* Screen */}
        <div
          className="absolute overflow-hidden bg-black"
          style={{ inset: "2.5%", borderRadius: "11% / 5%" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            className="h-full w-full object-cover opacity-90"
          />

          {/* Dynamic Island — 126pt wide at 393pt screen = ~32%; aspect 3.3:1 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full bg-black"
            style={{ top: "2.2%", width: "30%", aspectRatio: "3.3 / 1" }}
          />

          {/* Home indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/40"
            style={{ bottom: "1.5%", width: "32%", height: "0.6%" }}
          />
        </div>

        {/* Subtle glass sheen */}
        <div
          className="pointer-events-none absolute"
          style={{
            inset: "2.5%",
            borderRadius: "11% / 5%",
            background: "linear-gradient(135deg, rgba(255,255,255,0.055) 0%, transparent 52%)",
          }}
        />
      </div>
    </div>
  );
}
