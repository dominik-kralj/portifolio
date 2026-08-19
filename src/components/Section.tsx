import { Container, type ContainerProps } from "@chakra-ui/react";

export function Section({
	maxWidth = "1080px",
	children,
	...rest
}: ContainerProps) {
	return (
		<Container maxWidth={maxWidth} py="xl" {...rest}>
			{children}
		</Container>
	);
}
