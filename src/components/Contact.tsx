"use client";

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

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
	const [status, setStatus] = useState<Status>("idle");

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setStatus("sending");

		const form = e.currentTarget;
		const data = Object.fromEntries(new FormData(form));

		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(data),
			});

			if (!res.ok) {
				// Keep the server's reason instead of collapsing every failure into
				// one generic message — "not configured" needs a different response
				// from "invalid email".
				const detail = await res
					.json()
					.then((b) => b?.error)
					.catch(() => null);
				throw new Error(detail ?? `Request failed (${res.status})`);
			}

			setStatus("sent");
			form.reset();
		} catch (err) {
			console.error("Contact form:", err);
			setStatus("error");
		}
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
			<chakra.form
				onSubmit={handleSubmit}
				onInput={() => {
					if (status === "sent" || status === "error") setStatus("idle");
				}}
			>
				<Stack gap="4" bg="surface" p="6" borderRadius="lg">
					<chakra.input
						type="text"
						name="website"
						tabIndex={-1}
						autoComplete="off"
						aria-hidden="true"
						pos="absolute"
						left="-9999px"
						w="1px"
						h="1px"
						opacity="0"
					/>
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
					<Button
						type="submit"
						alignSelf="center"
						mt="2"
						px="8"
						loading={status === "sending"}
						disabled={status === "sending"}
					>
						{status === "sent" ? "Sent!" : "Send message"}
					</Button>
					{status === "sent" && (
						<Text textAlign="center" fontSize="13px" color="accent.fg">
							Thanks — I&apos;ll write back soon.
						</Text>
					)}
					{status === "error" && (
						<Text textAlign="center" fontSize="13px" color="red.500">
							Something went wrong — try again, or email me directly.
						</Text>
					)}
				</Stack>
			</chakra.form>
		</Box>
	);
}
