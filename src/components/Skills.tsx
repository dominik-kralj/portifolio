import { Badge, Box, Heading, HStack, SimpleGrid, Text } from "@chakra-ui/react";
import { Eyebrow } from "@/components/Eyebrow";
import { SKILL_GROUPS } from "@/content/site";

export function Skills() {
	return (
		<Box id="skills" mt="16" scrollMarginTop="var(--header-height)">
			<Eyebrow>Skills</Eyebrow>
			<Heading as="h2" fontSize={{ base: "26px", md: "30px" }} mt="2" mb="6">
				What I reach for (besides coffee)
			</Heading>
			<SimpleGrid columns={{ base: 1, md: 3 }} gap="6">
				{SKILL_GROUPS.map((group) => (
					<Box key={group.category} bg="accent2.subtle" borderRadius="lg" p="4">
						<Text fontWeight="700" fontSize="16px" color="accent2.fg" mb="3">
							{group.category}
						</Text>
						<HStack gap="2" flexWrap="wrap">
							{group.items.map((item) => (
								<Badge key={item} bg="bg" color="text">
									{item}
								</Badge>
							))}
						</HStack>
					</Box>
				))}
			</SimpleGrid>
		</Box>
	);
}
