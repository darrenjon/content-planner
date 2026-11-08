import { Box, Button, Center, Divider, Group, Stack, Text, Title } from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Board } from '@/features/posts/Board';
import { Composer } from '@/features/posts/Composer';
import { usePosts } from '@/features/posts/usePosts';
import { tokens } from '@/theme';
import type { Post, Status } from '@/types/post';

export const Route = createFileRoute('/')({
  component: BoardPage,
});

type ComposerState = { post?: Post; status: Status } | null;

function BoardPage() {
  const { data: posts = [], isError } = usePosts();
  const [composer, setComposer] = useState<ComposerState>(null);

  const openNew = (status: Status) => setComposer({ status });

  return (
    <>
      <Group component="header" justify="space-between" h={56} px={32} py={12}>
        <Group gap={8}>
          <Center w={24} h={24} bdrs={6} bg={tokens.text} c="white" fz={12} fw={700}>
            P
          </Center>
          <Text fz={15} fw={600}>
            Post Planner
          </Text>
        </Group>
        <Button onClick={() => openNew('idea')}>+ New</Button>
      </Group>
      <Divider color={tokens.border} />

      <Box component="main" px={32} pt={28} pb={32}>
        <Stack gap={6} mb={14}>
          <Title order={1} fz={26} fw={700}>
            My Posts
          </Title>
          <Text fz={14} c="dimmed">
            Track every post from idea to published.
          </Text>
        </Stack>
        {isError && (
          <Text fz={14} c={tokens.danger} mb={14}>
            Couldn’t load posts.
          </Text>
        )}
        <Board
          posts={posts}
          onOpenPost={(post) => setComposer({ post, status: post.status })}
          onNewPost={openNew}
        />
      </Box>

      {composer && (
        <Composer post={composer.post} status={composer.status} onClose={() => setComposer(null)} />
      )}
    </>
  );
}
