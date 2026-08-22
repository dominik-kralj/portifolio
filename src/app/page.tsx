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

		document.querySelectorAll("main [id]").forEach((el) => observer.observe(el));

		return () => observer.disconnect();
	}, [headerHeight]);

	return (
		<Box style={{ "--header-height": `${headerHeight}px` } as React.CSSProperties}>
			<Header ref={headerRef} activeId={activeId} />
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
