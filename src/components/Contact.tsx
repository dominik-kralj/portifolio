import {
	Box,
	Button,
	chakra,
	Heading,
	Input,
	Stack,
	Text,
	Textarea,
} from "@chakra-ui/react";
import { useState } from "react";
import { Eyebrow } from "@/components/Eyebrow";

export function Contact() {
	const [submitted, setSubmitted] = useState(false);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSubmitted(true);
	};

	return (
		<Box
			id="contact"
			maxW="620px"
			mx="auto"
			mt="16"
			scrollMarginTop="var(--header-height)"
		>
			<Eyebrow>Contact</Eyebrow>
			<Heading as="h2" fontSize={{ base: "26px", md: "30px" }} mt="2" mb="2">
				Let&apos;s chat
			</Heading>
			<Text color="textMuted" fontSize="15px" mb="6">
				No sales pitches, I promise. Just tell me what&apos;s up.
			</Text>
			<chakra.form onSubmit={handleSubmit}>
				<Stack gap="4" bg="surface" p="6" borderRadius="lg">
					<Box>
						<chakra.label
							htmlFor="contact-name"
							display="block"
							fontSize="sm"
							fontWeight="600"
							mb="1"
						>
							Name
						</chakra.label>
						<Input id="contact-name" name="name" required />
					</Box>
					<Box>
						<chakra.label
							htmlFor="contact-email"
							display="block"
							fontSize="sm"
							fontWeight="600"
							mb="1"
						>
							Email
						</chakra.label>
						<Input id="contact-email" name="email" type="email" required />
					</Box>
					<Box>
						<chakra.label
							htmlFor="contact-message"
							display="block"
							fontSize="sm"
							fontWeight="600"
							mb="1"
						>
							Message
						</chakra.label>
						<Textarea id="contact-message" name="message" required minH="110px" />
					</Box>
					<Button type="submit" alignSelf="center" mt="2" px="8">
						{submitted ? "Sent!" : "Send message"}
					</Button>
					{submitted && (
						<Text textAlign="center" fontSize="13px" color="accent.fg">
							Thanks — I&apos;ll write back soon.
						</Text>
					)}
				</Stack>
			</chakra.form>
		</Box>
	);
}
