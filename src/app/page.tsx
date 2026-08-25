"use client";

import { Box, chakra } from "@chakra-ui/react";
import { memo, useCallback, useEffect, useState } from "react";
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

// Nothing here depends on activeId, so memo stops a scroll-spy state change
// from re-rendering the whole page (each one was a ~200ms long task on mobile).
const MainSections = memo(function MainSections() {
	return (
		<Section as="main" id="main-content" tabIndex={-1}>
			<About />
			<Work />
			<Skills />
			<Experience />
			<OffTheClock />
			<Contact />
		</Section>
	);
});

const MemoHero = memo(Hero);

export default function Home() {
	const [activeId, setActiveId] = useState("about");
	const [headerHeight, setHeaderHeight] = useState(0);

	const headerRef = useCallback((node: HTMLDivElement | null) => {
		if (!node) return;

		setHeaderHeight(node.getBoundingClientRect().height);

		// The header grows when the mobile menu opens and rewraps on resize, so a
		// one-shot measurement goes stale and every anchor lands at the wrong offset.
		const observer = new ResizeObserver(([entry]) => {
			setHeaderHeight(entry.target.getBoundingClientRect().height);
		});
		observer.observe(node);

		return () => observer.disconnect();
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

		let frame = 0;
		const onScroll = () => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				handleScroll();
			});
		};

		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		handleScroll();

		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			if (frame) cancelAnimationFrame(frame);
		};
	}, [headerHeight]);

	return (
		<Box style={{ "--header-height": `${headerHeight}px` } as React.CSSProperties}>
			<chakra.a
				href="#main-content"
				pos="absolute"
				left="-9999px"
				zIndex="skipLink"
				bg="accent.subtle"
				color="accent.fg"
				px="4"
				py="3"
				borderRadius="md"
				fontWeight="600"
				_focus={{ left: "16px", top: "16px" }}
			>
				Skip to content
			</chakra.a>
			<Header ref={headerRef} activeId={activeId} onNavigate={setActiveId} />
			<MemoHero />

			<MainSections />

			<Footer />
		</Box>
	);
}
