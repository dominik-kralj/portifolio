import {
	Box,
	Heading,
	HStack,
	Image,
	SimpleGrid,
	Stack,
	Text,
} from "@chakra-ui/react";
import { Eyebrow } from "@/components/Eyebrow";
import { CURRENTLY, STATS } from "@/content/site";

export function About() {
	return (
		<Box id="about" scrollMarginTop="var(--header-height)">
			<Eyebrow>About</Eyebrow>
			<SimpleGrid
				columns={{ base: 1, md: 2 }}
				templateColumns={{ md: "1.3fr 0.9fr" }}
				alignItems="start"
				gap="8"
				mt="3"
			>
				<Box>
					<Heading as="h2" fontSize={{ base: "26px", md: "30px" }} mb="4">
						Hi, I&apos;m glad you clicked around.
					</Heading>
					<Text fontSize="17px" lineHeight="1.75" mb="6">
						I&apos;ve spent my career building frontends that hold up under
						real use — accessible, well-tested, and built to last beyond the
						demo. Most days that means React, Next.js, and TypeScript; a fair
						amount of it means untangling someone else&apos;s CSS. I care
						about component libraries that don&apos;t rot, and interfaces
						that work for everyone, not just the happy path.
					</Text>
					<HStack gap="6" flexWrap="wrap">
						{STATS.map((stat) => (
							<Box key={stat.label} bg="surface" borderRadius="md" px="4" py="3">
								<Text fontWeight="700" fontSize="24px" color="accent.fg">
									{stat.value}
								</Text>
								<Text fontSize="12px" color="textMuted" mt="1">
									{stat.label}
								</Text>
							</Box>
						))}
					</HStack>
				</Box>
				<Stack gap="6">
					<Image
						src="/dominik.jpg"
						alt="Dominik Kralj"
						loading="lazy"
						decoding="async"
						width="100%"
						aspectRatio="1"
						objectFit="cover"
						borderRadius="lg"
						borderWidth="2px"
						borderColor="accent2.solid"
					/>
					<Box
						bg="accent2.subtle"
						borderRadius="lg"
						p="6"
						borderWidth="2px"
						borderColor="accent2.solid"
					>
						<Text fontFamily="heading" fontSize="18px" color="accent2.fg" mb="2">
							Currently
						</Text>
						<Text fontSize="14px" lineHeight="1.6">
							{CURRENTLY}
						</Text>
					</Box>
				</Stack>
			</SimpleGrid>
		</Box>
	);
}
