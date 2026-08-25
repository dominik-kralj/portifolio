import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { caprasimo, figtree } from "@/styles/fonts";

const SITE_URL = "https://portifolio.kraljdominik97.workers.dev";
const DESCRIPTION =
	"Frontend developer with 5+ years building accessible, well-tested interfaces for enterprise and consumer products — React, Next.js, and TypeScript.";

export const metadata: Metadata = {
	// Required so the opengraph-image.png file convention resolves to an
	// absolute URL; relative ones are ignored by crawlers.
	metadataBase: new URL(SITE_URL),
	title: "Dominik Kralj — Frontend Developer",
	description: DESCRIPTION,
	openGraph: {
		type: "website",
		url: SITE_URL,
		siteName: "Dominik Kralj",
		title: "Dominik Kralj — Frontend Developer",
		description: DESCRIPTION,
		locale: "en_GB",
	},
	twitter: {
		card: "summary_large_image",
		title: "Dominik Kralj — Frontend Developer",
		description: DESCRIPTION,
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${caprasimo.variable} ${figtree.variable}`}
			suppressHydrationWarning
		>
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
