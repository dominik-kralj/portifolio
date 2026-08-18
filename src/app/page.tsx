"use client";

import { Box, Heading, Text } from "@chakra-ui/react";

export default function Home() {
  return (
    <Box p={10}>
      <Heading>Portfolio</Heading>
      <Text mt={2} color="fg.muted">
        Next.js + Chakra UI is set up and ready to go.
      </Text>
    </Box>
  );
}
