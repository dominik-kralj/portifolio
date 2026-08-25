"use client";

import {
	ClientOnly,
	IconButton,
	Skeleton,
	type IconButtonProps,
} from "@chakra-ui/react";
import { ThemeProvider, useTheme } from "next-themes";
import type { ComponentProps, SVGProps } from "react";
import { forwardRef } from "react";

export function ColorModeProvider(
	props: ComponentProps<typeof ThemeProvider>,
) {
	return <ThemeProvider attribute="class" disableTransitionOnChange {...props} />;
}

export function useColorMode() {
	const { resolvedTheme, setTheme } = useTheme();
	const toggleColorMode = () => {
		setTheme(resolvedTheme === "dark" ? "light" : "dark");
	};
	return { colorMode: resolvedTheme, setColorMode: setTheme, toggleColorMode };
}

function SunIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			width="1em"
			height="1em"
			{...props}
		>
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
		</svg>
	);
}

function MoonIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			width="1em"
			height="1em"
			{...props}
		>
			<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
		</svg>
	);
}

export const ColorModeButton = forwardRef<
	HTMLButtonElement,
	Omit<IconButtonProps, "aria-label">
>(function ColorModeButton(props, ref) {
	const { colorMode, toggleColorMode } = useColorMode();

	return (
		<ClientOnly fallback={<Skeleton boxSize="9" borderRadius="md" />}>
			<IconButton
				ref={ref}
				onClick={toggleColorMode}
				variant="ghost"
				size="sm"
				color="text"
				_hover={{ bg: "surface" }}
				aria-label={
					colorMode === "dark" ? "Switch to light mode" : "Switch to dark mode"
				}
				{...props}
			>
				{colorMode === "dark" ? <MoonIcon /> : <SunIcon />}
			</IconButton>
		</ClientOnly>
	);
});
