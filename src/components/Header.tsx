"use client";

import { Button, Collapsible, HStack, Link, Text, VStack } from "@chakra-ui/react";
import { forwardRef, useState } from "react";
import { Section } from "@/components/Section";
import { NAV_ITEMS } from "@/content/site";

type Props = {
	activeId: string;
};

export const Header = forwardRef<HTMLDivElement, Props>(function Header(
	{ activeId },
	ref,
) {
	const [open, setOpen] = useState(false);

	const navLink = (id: string, label: string, onClick?: () => void) => (
		<Link
			key={id}
			href={`#${id}`}
			cursor="pointer"
			onClick={onClick}
			aria-current={activeId === id ? "location" : undefined}
			color={activeId === id ? "accent.solid" : undefined}
		>
			{label}
		</Link>
	);

	return (
		<Section ref={ref} as="header" pos="sticky" top="0" zIndex="sticky" bg="bg">
			<Collapsible.Root open={open} onOpenChange={(d) => setOpen(d.open)}>
				<HStack justifyContent="space-between">
					<Text as="span" fontFamily="heading" fontWeight="400" fontSize="17px">
						Dominik Kralj
					</Text>

					<HStack as="nav" gap="md" display={{ base: "none", md: "flex" }}>
						{NAV_ITEMS.map(({ id, label }) => navLink(id, label))}
					</HStack>

					<HStack gap="sm">
						<Link
							href="/resume.pdf"
							download="Dominik-Kralj-CV.pdf"
							target="_blank"
						>
							<Button>Resume</Button>
						</Link>

						<Collapsible.Trigger
							aria-label={open ? "Close menu" : "Open menu"}
							display={{ base: "inline-flex", md: "none" }}
							alignItems="center"
							justifyContent="center"
							px="3"
							py="2"
							borderRadius="md"
							fontSize="sm"
							fontWeight="600"
							cursor="pointer"
						>
							{open ? "Close" : "Menu"}
						</Collapsible.Trigger>
					</HStack>
				</HStack>

				<Collapsible.Content display={{ md: "none" }}>
					<VStack
						as="nav"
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
