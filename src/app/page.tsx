"use client";

import { Section } from "@/components/Section";
import { Box, Heading, HStack, Link } from "@chakra-ui/react";

export default function Home() {
	return (
		<Box>
			<Section as="header" maxWidth="780px">
				<HStack justifyContent="space-between" flexWrap="wrap" rowGap="sm">
					<Heading as="h1">Dominik Kralj</Heading>
					<HStack as="nav" gap="md" flexWrap="wrap" rowGap="sm">
						<Link href="#about">About</Link>
						<Link href="#work">Work</Link>
						<Link href="#skills">Skills</Link>
						<Link href="#experience">Experience</Link>
						<Link href="#off-the-clock">Off the clock</Link>
						<Link href="#writing">Writing</Link>
						<Link href="#contact">Contact</Link>
					</HStack>
				</HStack>

				<Box>Hero</Box>
			</Section>

			<Section as="main">
				<Box id="about">About</Box>
				<Box id="work">Selected Work</Box>
				<Box id="skills">Skills</Box>
				<Box id="experience">Experience</Box>
				<Box id="off-the-clock">Off the clock</Box>
				<Box id="writing">Writing</Box>
				<Box id="contact">Contact</Box>
			</Section>

			<Section as="footer">
				<Box>Footer</Box>
			</Section>
		</Box>
	);
}
