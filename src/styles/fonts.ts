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
	display: "swap",
});
