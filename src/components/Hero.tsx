import { Badge, Button, Heading, HStack, Text } from "@chakra-ui/react";
import { Section } from "@/components/Section";

export function Hero() {
	return (
		<Section maxWidth="780px" pt={{ base: "12", md: "20" }} pb="12">
			<Badge colorPalette="accent2" variant="subtle" mb="4">
				Frontend Developer
			</Badge>
			<Heading
				as="h1"
				fontSize={{ base: "42px", md: "54px" }}
				lineHeight="1.1"
				letterSpacing="-0.01em"
				mb="4"
			>
				Dominik Kralj
			</Heading>
			<Text fontSize="lg" lineHeight="1.7" maxW="560px" mb="6">
				I build accessible, user-friendly interfaces for enterprise and
				consumer products — from component libraries to full production apps
				— using React, Next.js, and TypeScript.
			</Text>
			<HStack gap="3" flexWrap="wrap">
				<Button asChild>
					<a href="#work">See my work</a>
				</Button>
				<Button
					asChild
					variant="outline"
					borderWidth="2px"
					borderColor="accent2.solid"
					color="accent2.fg"
				>
					<a href="#contact">Say hello</a>
				</Button>
			</HStack>
		</Section>
	);
}
