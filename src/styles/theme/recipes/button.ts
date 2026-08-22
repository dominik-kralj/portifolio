import { defineRecipe } from "@chakra-ui/react";

export const buttonRecipe = defineRecipe({
	base: {
		fontFamily: "body",
		fontWeight: "semibold",
		fontSize: "15px",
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
