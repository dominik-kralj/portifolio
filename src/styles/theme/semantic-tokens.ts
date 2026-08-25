import { defineSemanticTokens } from "@chakra-ui/react";

export const semanticTokens = defineSemanticTokens({
	colors: {
		// Chakra resolves focus rings from colors.colorPalette.focusRing and every
		// component defaults to the gray palette. Its default is gray.400, which
		// is 2.15:1 on our light bg and fails WCAG 2.2's 3:1 for non-text.
		// Must use _light (not base) — Chakra defines its own under _light, and a
		// condition key outranks the base value.
		gray: {
			focusRing: {
				value: {
					_light: "{colors.accent.700}",
					_dark: "{colors.accent.300}",
				},
			},
		},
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
		border: {
			DEFAULT: {
				value: {
					_light: "{colors.neutral.400}",
					_dark: "{colors.neutral.600}",
				},
			},
		},
		accent: {
			focusRing: {
				value: {
					_light: "{colors.accent.700}",
					_dark: "{colors.accent.300}",
				},
			},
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
			contrast: {
				value: "{colors.neutral.900}",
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
});
