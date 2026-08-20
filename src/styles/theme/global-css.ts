import { defineGlobalStyles } from "@chakra-ui/react";

export const globalCss = defineGlobalStyles({
	body: { bg: "bg", color: "text", fontFamily: "body" },
	"h1, h2, h3, h4": { fontFamily: "heading" },
	"::selection": { background: "accent.subtle" },
	":focus-visible": {
		outline: "2px solid",
		outlineColor: "accent.solid",
		outlineOffset: "2px",
	},
});
