import { Box, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import { Eyebrow } from "@/components/Eyebrow";
import { HOBBIES } from "@/content/site";

export function OffTheClock() {
	return (
		<Box id="off-the-clock" mt="16" scrollMarginTop="var(--header-height)">
			<Eyebrow>Off the clock</Eyebrow>
			<Heading as="h2" fontSize={{ base: "26px", md: "30px" }} mt="2" mb="6">
				Things I do that aren&apos;t debugging CSS
			</Heading>
			<SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap="4">
				{HOBBIES.map((hobby) => (
					<Box
						key={hobby.title}
						bg="accent.subtle"
						borderRadius="lg"
						p="5"
						transition="transform 0.15s ease"
						_hover={{ transform: "translateY(-3px) rotate(-0.5deg)" }}
					>
						<Text fontWeight="700" fontSize="17px" color="accent.fg" mb="2">
							{hobby.title}
						</Text>
						<Text fontSize="14px" lineHeight="1.6" opacity="0.85">
							{hobby.blurb}
						</Text>
					</Box>
				))}
			</SimpleGrid>
		</Box>
	);
}
