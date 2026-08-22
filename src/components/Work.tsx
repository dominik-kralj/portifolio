import { Badge, Box, Heading, HStack, Stack, Text } from "@chakra-ui/react";
import { Eyebrow } from "@/components/Eyebrow";
import { PROJECTS } from "@/content/site";

export function Work() {
	return (
		<Box
			id="work"
			bg="surface"
			borderRadius="lg"
			p={{ base: "6", md: "8" }}
			mt="16"
			scrollMarginTop="var(--header-height)"
		>
			<Eyebrow>Selected work</Eyebrow>
			<Heading as="h2" fontSize={{ base: "26px", md: "30px" }} mt="2" mb="6">
				A couple of things I actually finished
			</Heading>
			<Stack gap="6">
				{PROJECTS.map((project) => (
					<Box key={project.title} bg="bg" borderRadius="md" p="4" boxShadow="md">
						<Text fontWeight="700" fontSize="20px" mb="2">
							{project.title}
						</Text>
						<Text fontSize="15px" lineHeight="1.7" mb="3">
							{project.description}
						</Text>
						<HStack gap="2" flexWrap="wrap">
							{project.tags.map((tag) => (
								<Badge key={tag} colorPalette="accent" variant="subtle">
									{tag}
								</Badge>
							))}
						</HStack>
					</Box>
				))}
			</Stack>
		</Box>
	);
}
