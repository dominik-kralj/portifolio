import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Eyebrow } from "@/components/Eyebrow";
import { EXPERIENCE } from "@/content/site";

export function Experience() {
	return (
		<Box id="experience" mt="16" scrollMarginTop="var(--header-height)">
			<Eyebrow>Experience</Eyebrow>
			<Heading as="h2" fontSize={{ base: "26px", md: "30px" }} mt="2" mb="6">
				Where I&apos;ve clocked in
			</Heading>
			<Stack gap="4">
				{EXPERIENCE.map((job) => (
					<SimpleGrid
						key={job.role + job.company}
						columns={{ base: 1, md: 2 }}
						templateColumns={{ md: "130px 1fr" }}
						gap="6"
						p="4"
						borderRadius="md"
						bg="surface"
					>
						<Text fontSize="13px" color="textMuted">
							{job.period}
						</Text>
						<Box>
							<Text fontWeight="700" fontSize="17px" mb="1">
								{job.role}{" "}
								<Text as="span" fontWeight="600" color="textMuted">
									&middot; {job.company}
								</Text>
							</Text>
							<Text fontSize="14px" lineHeight="1.65" opacity="0.85">
								{job.description}
							</Text>
						</Box>
					</SimpleGrid>
				))}
			</Stack>
		</Box>
	);
}
