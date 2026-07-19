// Realistic iPhone frame — accurate 9:19.5 ratio, squircle corners, titanium
// side buttons, and a uniform bezel.
// Insets/radii are paired as "% of width / equivalent % of height" (×9/19.5)
// so the bezel and corners stay uniform despite CSS percentage rules.
interface PhoneFrameProps {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
}

const BUTTON_STYLE = {
  background: "linear-gradient(to right, #17171a 0%, #3e3e44 45%, #55555c 100%)",
  boxShadow:
    "-1px 0 2px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(0,0,0,0.4)",
  borderRadius: "2px 0 0 2px",
};

export default function PhoneFrame({ src, alt, eager = false, className = "" }: PhoneFrameProps) {
  return (
    <div className={"relative w-full " + className}>
      <div className="relative" style={{ aspectRatio: "9 / 19.5" }}>

        {/* Side buttons — DOM-first so the frame overlaps their inner edge */}

        {/* Action button — left, near top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ ...BUTTON_STYLE, left: "-1.4%", top: "16.5%", width: "3%", height: "3.2%" }}
        />
        {/* Volume Up */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ ...BUTTON_STYLE, left: "-1.4%", top: "23.5%", width: "3%", height: "6.2%" }}
        />
        {/* Volume Down */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ ...BUTTON_STYLE, left: "-1.4%", top: "31.5%", width: "3%", height: "6.2%" }}
        />
        {/* Power / Side button — right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            ...BUTTON_STYLE,
            background: "linear-gradient(to left, #17171a 0%, #3e3e44 45%, #55555c 100%)",
            boxShadow:
              "1px 0 2px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(0,0,0,0.4)",
            borderRadius: "0 2px 2px 0",
            right: "-1.4%",
            top: "25.5%",
            width: "3%",
            height: "9.8%",
          }}
        />

        {/* Titanium frame — brushed-metal gradient with a bright rim light */}
        <div
          className="absolute inset-0"
          style={{
            borderRadius: "15% / 6.92%",
            background:
              "linear-gradient(170deg, #6a6a70 0%, #47474c 22%, #313136 55%, #232327 82%, #303034 100%)",
            boxShadow:
              "0 28px 56px -14px rgba(0,0,0,0.88), " +
              "0 0 0 0.5px rgba(255,255,255,0.14), " +
              "inset 0 1px 1px rgba(255,255,255,0.22), " +
              "inset 0 -1px 1px rgba(0,0,0,0.5)",
          }}
        />

        {/* Black bezel between the metal rim and the screen — uniform thickness */}
        <div
          className="absolute bg-black"
          style={{ inset: "0.65% 1.4%", borderRadius: "13.6% / 6.28%" }}
        />

        {/* Screen */}
        <div
          className="absolute overflow-hidden bg-black"
          style={{ inset: "1.57% 3.4%", borderRadius: "11.6% / 5.35%" }}
        >
          {/* No fake Dynamic Island / home indicator overlays — the app
              screenshots already include their own status bar and chrome,
              so overlays would double up and cover real content. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Subtle glass sheen */}
        <div
          className="pointer-events-none absolute"
          style={{
            inset: "1.57% 3.4%",
            borderRadius: "11.6% / 5.35%",
            background: "linear-gradient(135deg, rgba(255,255,255,0.055) 0%, transparent 52%)",
          }}
        />
      </div>
    </div>
  );
}
