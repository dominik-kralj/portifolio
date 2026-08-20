import { defineRecipe } from "@chakra-ui/react";

export const linkRecipe = defineRecipe({
	base: {
		transitionProperty: "color",
		transitionDuration: "moderate",
	},
	variants: {
		variant: {
			plain: {
				_hover: {
					textDecoration: "none",
					color: "accent.solid",
				},
			},
		},
	},
});
