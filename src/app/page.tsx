"use client";

import { Section } from "@/components/Section";
import { Box, Heading, HStack, Link, Button } from "@chakra-ui/react";
import { useCallback, useEffect, useState } from "react";

const NAV_ITEMS = [
	{ id: "about", label: "About" },
	{ id: "work", label: "Work" },
	{ id: "skills", label: "Skills" },
	{ id: "experience", label: "Experience" },
	{ id: "off-the-clock", label: "Off the clock" },
	{ id: "writing", label: "Writing" },
	{ id: "contact", label: "Contact" },
];

const SECTIONS = [
	{ id: "about", label: "About" },
	{ id: "work", label: "Selected Work" },
	{ id: "skills", label: "Skills" },
	{ id: "experience", label: "Experience" },
	{ id: "off-the-clock", label: "Off the clock" },
	{ id: "writing", label: "Writing" },
	{ id: "contact", label: "Contact" },
];

export default function Home() {
	const [activeId, setActiveId] = useState("about");
	const [headerHeight, setHeaderHeight] = useState(0);

	const headerRef = useCallback((node: HTMLDivElement | null) => {
		if (node) setHeaderHeight(node.getBoundingClientRect().height);
	}, []);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) setActiveId(entry.target.id);
				});
			},
			{ rootMargin: `-${headerHeight}px 0px -50% 0px` },
		);

		document
			.querySelectorAll("main [id]")
			.forEach((el) => observer.observe(el));

		return () => observer.disconnect();
	}, [headerHeight]);

	return (
		<Box>
			<Section
				ref={headerRef}
				as="header"
				pos="sticky"
				top="0"
				zIndex="sticky"
				bg="bg"
			>
				<HStack justifyContent="space-between" flexWrap="wrap" rowGap="sm">
					<Heading as="h1">Dominik Kralj</Heading>
					<HStack as="nav" gap="md" flexWrap="wrap" rowGap="sm">
						{NAV_ITEMS.map(({ id, label }) => (
							<Link
								key={id}
								href={`#${id}`}
								cursor="pointer"
								aria-current={activeId === id ? "location" : undefined}
								color={activeId === id ? "accent.solid" : undefined}
							>
								{label}
							</Link>
						))}
					</HStack>

					<Link
						href="/resume.pdf"
						download="Dominik-Kralj-CV.pdf"
						target="_blank"
					>
						<Button>Resume</Button>
					</Link>
				</HStack>
			</Section>

			<Section maxWidth="780px">
				<Box>Hero</Box>
			</Section>

			<Section as="main">
				{SECTIONS.map(({ id, label }) => (
					<Box
						key={id}
						id={id}
						minH="100vh"
						scrollMarginTop={`${headerHeight}px`}
					>
						{label}
					</Box>
				))}
			</Section>

			<Section as="footer">
				<Box>Footer</Box>
			</Section>
		</Box>
	);
}
