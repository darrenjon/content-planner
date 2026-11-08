import { Container, Stack, Text, Title } from '@mantine/core';
import { IconRocket } from '@tabler/icons-react';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <Container py="xl">
      <Stack align="center" gap="sm">
        <IconRocket size={48} stroke={1.5} />
        <Title order={1}>Vite Mantine Starter</Title>
        <Text c="dimmed">Edit src/routes/index.tsx to get started.</Text>
      </Stack>
    </Container>
  );
}
