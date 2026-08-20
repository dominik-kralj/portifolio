import { defineRecipe } from "@chakra-ui/react";

export const buttonRecipe = defineRecipe({
	base: {
		fontFamily: "heading",
	},
	variants: {
		variant: {
			solid: {
				background: "accent.solid",
				color: "accent.contrast",

				_hover: {
					background: "accent.solidHover",
				},
				_active: {
					background: "accent.solidActive",
				},
			},
		},
	},
});
