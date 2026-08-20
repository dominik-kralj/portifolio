import { Container, type ContainerProps } from "@chakra-ui/react";
import { forwardRef } from "react";

export const Section = forwardRef<HTMLDivElement, ContainerProps>(
	function Section({ maxWidth = "1080px", children, ...rest }, ref) {
		return (
			<Container ref={ref} maxWidth={maxWidth} py="xl" {...rest}>
				{children}
			</Container>
		);
	},
);
