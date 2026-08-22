"use client";

import { Box } from "@chakra-ui/react";
import { useCallback, useEffect, useState } from "react";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { OffTheClock } from "@/components/OffTheClock";
import { Section } from "@/components/Section";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { NAV_ITEMS } from "@/content/site";

export default function Home() {
	const [activeId, setActiveId] = useState("about");
	const [headerHeight, setHeaderHeight] = useState(0);

	const headerRef = useCallback((node: HTMLDivElement | null) => {
		if (node) setHeaderHeight(node.getBoundingClientRect().height);
	}, []);

	useEffect(() => {
		const sections = NAV_ITEMS.map(({ id }) =>
			document.getElementById(id),
		).filter((el): el is HTMLElement => el !== null);

		if (sections.length === 0) return;

		const handleScroll = () => {
			const atBottom =
				window.scrollY + window.innerHeight >=
				document.documentElement.scrollHeight - 2;

			if (atBottom) {
				setActiveId(sections[sections.length - 1].id);
				return;
			}

			const threshold = headerHeight + 32;

			let current = sections[0].id;
			for (const section of sections) {
				if (section.getBoundingClientRect().top <= threshold) {
					current = section.id;
				}
			}
			setActiveId(current);
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		window.addEventListener("resize", handleScroll);
		handleScroll();

		return () => {
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleScroll);
		};
	}, [headerHeight]);

	return (
		<Box style={{ "--header-height": `${headerHeight}px` } as React.CSSProperties}>
			<Header ref={headerRef} activeId={activeId} onNavigate={setActiveId} />
			<Hero />

			<Section as="main">
				<About />
				<Work />
				<Skills />
				<Experience />
				<OffTheClock />
				<Contact />
			</Section>

			<Footer />
		</Box>
	);
}
