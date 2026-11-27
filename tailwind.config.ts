import type { Config } from "tailwindcss";

// Design tokens (light theme). Deep green is the brand primary; amber/red/grey are status colours.
// Use these names in components, e.g. `bg-surface`, `text-ink-muted`.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F4F2EC", // page background (warm off-white)
        surface: {
          DEFAULT: "#FFFFFF", // cards
          raised: "#FFFFFF", // cards sitting on a panel
          sunken: "#F8F6F1", // inputs and plan boxes inside white cards
        },
        line: {
          DEFAULT: "#E2DFD6", // borders
          strong: "#CFCBBF", // slightly stronger lines (connectors, dividers)
        },
        ink: {
          DEFAULT: "#0E1A14", // primary text, dark buttons
          secondary: "#5B635E", // body text
          muted: "#5B635E", // labels, captions
        },
        // Brand primary (deep green): buttons, links, eyebrows, highlighted words, numbers, focus rings.
        // (The token is still called "accent" so every component picks it up.)
        accent: {
          DEFAULT: "#0F5132",
          hover: "#0B3F27",
          soft: "#DCE8E0", // tint: highlight backgrounds, subtle chips, secondary buttons
          "soft-hover": "#CDDDD3",
        },
        // Status badges. Active / Approved / Within limits use the brand tint.
        status: {
          "active-bg": "#DCE8E0",
          "active-fg": "#0F5132",
          "awaiting-bg": "#FBEBC8",
          "awaiting-fg": "#8A4B08",
          "paused-bg": "#ECEAE4",
          "paused-fg": "#5B635E",
          "blocked-bg": "#F8DEDB",
          "blocked-fg": "#A3261B",
          live: "#1E7A4C", // non-text status marks: live dot, "Active" toggle
        },
        // ImagePanel background: tint at the top fading into the page colour
        panel: {
          sky: "#DCE8E0",
          mist: "#E8ECE4",
          warm: "#F4F2EC",
        },
      },
      borderRadius: {
        pill: "999px",
        panel: "28px",
        chat: "20px",
        card: "16px",
        input: "12px",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        product: "0 1px 2px rgba(14,26,20,0.04), 0 12px 32px -8px rgba(14,26,20,0.10), 0 40px 80px -24px rgba(14,26,20,0.08)",
        card: "0 1px 2px rgba(14,26,20,0.04), 0 8px 24px -16px rgba(14,26,20,0.10)",
      },
      keyframes: {
        blink: { "0%, 49%": { opacity: "1" }, "50%, 100%": { opacity: "0" } },
        fadein: { from: { opacity: "0", transform: "translateY(3px)" }, to: { opacity: "1", transform: "none" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        pulse: { "0%": { boxShadow: "0 0 0 0 rgba(30,122,76,0.45)" }, "70%, 100%": { boxShadow: "0 0 0 6px rgba(30,122,76,0)" } },
        // Dot travelling along a connector (flow diagram)
        "travel-x": { "0%": { left: "0%", opacity: "0" }, "12%, 88%": { opacity: "1" }, "100%": { left: "100%", opacity: "0" } },
        "travel-y": { "0%": { top: "0%", opacity: "0" }, "12%, 88%": { opacity: "1" }, "100%": { top: "100%", opacity: "0" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        marquee: "marquee 48s linear infinite",
        pulse: "pulse 2s ease-out infinite",
        "travel-x": "travel-x 3.2s ease-in-out infinite",
        "travel-y": "travel-y 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
