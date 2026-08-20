import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

import { globalCss } from "./global-css";
import { recipes } from "./recipes";
import { semanticTokens } from "./semantic-tokens";
import { tokens } from "./tokens";

const config = defineConfig({
	theme: {
		tokens,
		semanticTokens,
		recipes,
	},
	globalCss,
});

export const system = createSystem(defaultConfig, config);
export default system;
