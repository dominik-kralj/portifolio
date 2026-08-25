import {
	Badge,
	Box,
	Heading,
	HStack,
	Image,
	Link,
	Stack,
	Text,
} from "@chakra-ui/react";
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
					<Box
						key={project.title}
						bg="bg"
						borderRadius="md"
						overflow="hidden"
						boxShadow="md"
					>
						{project.image && (
							<Image
								src={project.image}
								srcSet={
									project.imageSmall
										? `${project.imageSmall} 500w, ${project.image} 1000w`
										: undefined
								}
								// Card is full-bleed inside a 1080px container less its padding.
								sizes="(min-width: 1120px) 1016px, 100vw"
								alt={project.imageAlt}
								loading="lazy"
								decoding="async"
								width="100%"
								aspectRatio="12 / 5"
								objectFit="cover"
								objectPosition="top"
								borderBottomWidth="1px"
								borderColor="divider"
							/>
						)}
						<Box p="4">
						<HStack justifyContent="space-between" alignItems="baseline" gap="3" mb="2">
							<Text fontWeight="700" fontSize="20px">
								{project.title}
							</Text>
							{project.href && (
								<Link
									href={project.href}
									target="_blank"
									rel="noopener noreferrer"
									color="accent.fg"
									fontSize="14px"
									fontWeight="600"
									flexShrink="0"
								>
									Visit site <Box as="span" aria-hidden="true">&#8599;</Box>
								</Link>
							)}
						</HStack>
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
						{project.note && (
							<Text fontSize="13px" color="textMuted" mt="3" fontStyle="italic">
								{project.note}
							</Text>
						)}
						</Box>
					</Box>
				))}
			</Stack>
		</Box>
	);
}
