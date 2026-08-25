import localFont from "next/font/local";

export const caprasimo = localFont({
	src: "./fonts/caprasimo-400.woff2",
	variable: "--font-caprasimo",
	weight: "400",
	display: "swap",
});

// Variable font covering the whole 300-900 range. The previous static 400-only
// file meant every fontWeight of 600/700 in the UI was synthesised by the
// browser (faux bold) rather than drawn from real glyphs.
export const figtree = localFont({
	src: "./fonts/figtree-variable.woff2",
	variable: "--font-figtree",
	weight: "300 900",
	// "optional" rather than "swap": body text is the LCP element, and swap
	// paints fallback text then repaints when the webfont lands — LCP records
	// the later paint (measured elementRenderDelay of 1208ms). "optional" skips
	// that repaint. The font is preloaded, so it still applies on all but the
	// slowest first loads, and is cached from then on.
	display: "optional",
});
