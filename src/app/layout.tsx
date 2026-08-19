import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { caprasimo, figtree } from "@/styles/fonts";

export const metadata: Metadata = {
	title: "Dominik | Portfolio",
	description: "Personal portfolio built with Next.js and Chakra UI",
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
