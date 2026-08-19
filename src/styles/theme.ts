import {
	createSystem,
	defaultConfig,
	defineConfig,
	defineRecipe,
} from "@chakra-ui/react";

const config = defineConfig({
	theme: {
		tokens: {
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
		},
		semanticTokens: {
			colors: {
				bg: {
					value: { base: "#f5ead8", _dark: "#211d17" },
				},
				surface: {
					value: { base: "#ebddc5", _dark: "#2c2620" },
				},
				text: {
					value: { base: "#201e1d", _dark: "#f3ece1" },
				},
				textMuted: {
					value: {
						base: "{colors.neutral.700}",
						_dark: "{colors.neutral.400}",
					},
				},
				divider: {
					value: {
						base: "rgba(32,30,29,0.16)",
						_dark: "rgba(243,236,225,0.14)",
					},
				},
				accent: {
					solid: {
						value: {
							base: "{colors.accent.500}",
							_dark: "{colors.accent.400}",
						},
					},
					solidHover: {
						value: {
							base: "{colors.accent.600}",
							_dark: "{colors.accent.300}",
						},
					},
					solidActive: {
						value: {
							base: "{colors.accent.700}",
							_dark: "{colors.accent.200}",
						},
					},
					subtle: {
						value: {
							base: "{colors.accent.100}",
							_dark: "{colors.accent.900}",
						},
					},
					fg: {
						value: {
							base: "{colors.accent.700}",
							_dark: "{colors.accent.300}",
						},
					},
				},
				accent2: {
					solid: {
						value: {
							base: "{colors.accent2.500}",
							_dark: "{colors.accent2.400}",
						},
					},
					subtle: {
						value: {
							base: "{colors.accent2.100}",
							_dark: "{colors.accent2.900}",
						},
					},
					fg: {
						value: {
							base: "{colors.accent2.700}",
							_dark: "{colors.accent2.300}",
						},
					},
				},
			},
			shadows: {
				sm: {
					value: {
						base: "0 1px 2px rgba(46,43,37,0.14)",
						_dark: "0 1px 2px rgba(0,0,0,0.4)",
					},
				},
				md: {
					value: {
						base: "0 3px 10px rgba(46,43,37,0.16)",
						_dark: "0 3px 10px rgba(0,0,0,0.45)",
					},
				},
				lg: {
					value: {
						base: "0 12px 32px rgba(46,43,37,0.22)",
						_dark: "0 12px 32px rgba(0,0,0,0.55)",
					},
				},
			},
		},
		recipes: {
			heading: defineRecipe({
				base: { fontWeight: "400" },
			}),
		},
	},
	globalCss: {
		body: { bg: "bg", color: "text", fontFamily: "body" },
		"h1, h2, h3, h4": { fontFamily: "heading" },
		"::selection": { background: "accent.subtle" },
		":focus-visible": {
			outline: "2px solid",
			outlineColor: "accent.solid",
			outlineOffset: "2px",
		},
	},
});

export const system = createSystem(defaultConfig, config);
export default system;
