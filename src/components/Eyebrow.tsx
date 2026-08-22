import { Text } from "@chakra-ui/react";

export function Eyebrow({ children }: { children: React.ReactNode }) {
	return (
		<Text fontSize="sm" fontWeight="semibold" color="accent.fg">
			{children}
		</Text>
	);
}
