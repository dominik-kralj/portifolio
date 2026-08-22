import { HStack, Link, Text } from "@chakra-ui/react";
import { Section } from "@/components/Section";

export function Footer() {
	return (
		<Section as="footer">
			<HStack
				justifyContent="space-between"
				alignItems="center"
				flexWrap="wrap"
				gap="4"
				fontSize="13px"
				color="textMuted"
			>
				<Text suppressHydrationWarning>
					&copy; {new Date().getFullYear()} Dominik Kralj
				</Text>
				<HStack gap="4">
					<Link
						href="https://github.com/dominik-kralj"
						color="inherit"
						target="_blank"
						rel="noopener noreferrer"
					>
						GitHub
					</Link>
					<Link
						href="https://www.linkedin.com/in/dominik-kralj-637568210/"
						color="inherit"
						target="_blank"
						rel="noopener noreferrer"
					>
						LinkedIn
					</Link>
				</HStack>
			</HStack>
		</Section>
	);
}
