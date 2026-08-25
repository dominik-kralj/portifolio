"use client";

import {
	Button,
	Collapsible,
	HStack,
	Link,
	Text,
	VStack,
} from "@chakra-ui/react";
import type { SVGProps } from "react";
import { forwardRef, useState } from "react";
import { ColorModeButton } from "@/components/ui/color-mode";
import { Section } from "@/components/Section";
import { NAV_ITEMS } from "@/content/site";

type Props = {
	activeId: string;
	onNavigate: (id: string) => void;
};

function MenuIcon(props: SVGProps<SVGSVGElement>) {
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
			<path d="M4 6h16M4 12h16M4 18h16" />
		</svg>
	);
}

function CloseIcon(props: SVGProps<SVGSVGElement>) {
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
			<path d="M6 6l12 12M18 6L6 18" />
		</svg>
	);
}

export const Header = forwardRef<HTMLDivElement, Props>(function Header(
	{ activeId, onNavigate },
	ref,
) {
	const [open, setOpen] = useState(false);

	const navLink = (id: string, label: string, onClick?: () => void) => (
		<Link
			key={id}
			href={`#${id}`}
			cursor="pointer"
			onClick={(event) => {
				const target = document.getElementById(id);
				if (!target) return;

				event.preventDefault();
				target.scrollIntoView();
				history.replaceState(null, "", `#${id}`);
				onNavigate(id);
				onClick?.();
			}}
			aria-current={activeId === id ? "location" : undefined}
			color={activeId === id ? "accent.fg" : "text"}
		>
			{label}
		</Link>
	);

	return (
		<Section
			ref={ref}
			as="header"
			pos="sticky"
			top="0"
			zIndex="sticky"
			bg="bg"
			py={{ base: "md", md: "xl" }}
		>
			<Collapsible.Root open={open} onOpenChange={(d) => setOpen(d.open)}>
				<HStack justifyContent="space-between">
					<Text as="span" fontFamily="heading" fontWeight="400" fontSize="17px">
						Dominik Kralj
					</Text>

					<HStack
						as="nav"
						aria-label="Main"
						gap="md"
						display={{ base: "none", md: "flex" }}
					>
						{NAV_ITEMS.map(({ id, label }) => navLink(id, label))}
					</HStack>

					<HStack gap="sm">
						<Button asChild>
							<a
								href="/resume.pdf"
								download="Dominik-Kralj-CV.pdf"
								target="_blank"
								rel="noopener noreferrer"
							>
								Resume
							</a>
						</Button>

						{/* Icon-only: the "Menu"/"Close" label was 59px wide and the
						    mobile header only has ~6px of slack at 360px. boxSize="9"
						    matches the colour-mode toggle beside it. */}
						<Collapsible.Trigger
							aria-label={open ? "Close menu" : "Open menu"}
							display={{ base: "inline-flex", md: "none" }}
							alignItems="center"
							justifyContent="center"
							boxSize="9"
							borderRadius="md"
							fontSize="18px"
							color="text"
							cursor="pointer"
							_hover={{ bg: "surface" }}
						>
							{open ? <CloseIcon /> : <MenuIcon />}
						</Collapsible.Trigger>

						<ColorModeButton />
					</HStack>
				</HStack>

				<Collapsible.Content display={{ md: "none" }}>
					<VStack
						as="nav"
						aria-label="Mobile"
						align="stretch"
						gap="sm"
						pt="4"
						pb="2"
						borderTopWidth="1px"
						borderColor="divider"
						mt="4"
					>
						{NAV_ITEMS.map(({ id, label }) =>
							navLink(id, label, () => setOpen(false)),
						)}
					</VStack>
				</Collapsible.Content>
			</Collapsible.Root>
		</Section>
	);
});
