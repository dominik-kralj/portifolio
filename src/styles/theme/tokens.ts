import { defineTokens } from "@chakra-ui/react";

export const tokens = defineTokens({
	fonts: {
		heading: { value: `var(--font-caprasimo), system-ui, sans-serif` },
		body: { value: `var(--font-figtree), system-ui, sans-serif` },
	},
	radii: {
		sm: { value: "8px" },
		md: { value: "16px" },
		lg: { value: "28px" },
		full: { value: "999px" },
	},
	spacing: {
		xs: { value: "4px" },
		sm: { value: "8px" },
		md: { value: "16px" },
		lg: { value: "32px" },
		xl: { value: "64px" },
	},
	colors: {
		neutral: {
			100: { value: "#f9f4ed" },
			200: { value: "#eee7db" },
			300: { value: "#dcd3c4" },
			400: { value: "#c0b6a5" },
			500: { value: "#a19786" },
			600: { value: "#82796a" },
			700: { value: "#645c50" },
			800: { value: "#474238" },
			900: { value: "#2e2b25" },
		},
		accent: {
			100: { value: "#fff2eb" },
			200: { value: "#ffe1d0" },
			300: { value: "#ffc6a5" },
			400: { value: "#f6a06b" },
			500: { value: "#d67f48" },
			600: { value: "#b2622d" },
			700: { value: "#8c491a" },
			800: { value: "#643312" },
			900: { value: "#402310" },
		},
		accent2: {
			100: { value: "#f0fae1" },
			200: { value: "#e1eecc" },
			300: { value: "#ccdbb2" },
			400: { value: "#aebf92" },
			500: { value: "#8fa073" },
			600: { value: "#728157" },
			700: { value: "#56633f" },
			800: { value: "#3d472b" },
			900: { value: "#272e1b" },
		},
	},
});
