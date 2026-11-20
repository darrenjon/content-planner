import { Group, Stack, UnstyledButton } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { StatusBadge } from '@/components/StatusBadge';
import { StepNumber } from '@/components/StepNumber';
import { PostCard } from '@/features/posts/PostCard';
import { STATUSES } from '@/features/posts/statuses';
import { tokens } from '@/theme';
import type { Post, Status } from '@/types/post';

type BoardProps = {
  posts: Post[];
  onOpenPost: (post: Post) => void;
  onNewPost: (status: Status) => void;
};

export function Board({ posts, onOpenPost, onNewPost }: BoardProps) {
  return (
    <Group align="flex-start" gap={14} wrap="nowrap">
      {STATUSES.map(({ value }, index) => (
        <Stack key={value} flex={1} miw={0} p={10} gap={8} bg={tokens.columnBg} bdrs={8}>
          <Group justify="space-between">
            <Group gap={6}>
              <StepNumber step={index + 1} />
              <StatusBadge status={value} />
            </Group>
            {index < STATUSES.length - 1 && (
              <IconArrowRight size={16} color={tokens.textMuted} aria-hidden />
            )}
          </Group>
          {posts
            .filter((post) => post.status === value)
            .map((post) => (
              <PostCard key={post.id} post={post} onClick={() => onOpenPost(post)} />
            ))}
          <UnstyledButton p={6} fz={13} fw={500} c="dimmed" onClick={() => onNewPost(value)}>
            + New
          </UnstyledButton>
        </Stack>
      ))}
    </Group>
  );
}
