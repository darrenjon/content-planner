import { Box, Group, Stack, UnstyledButton } from '@mantine/core';
import { StatusBadge } from '@/components/StatusBadge';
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
      {STATUSES.map(({ value }) => (
        <Stack key={value} flex={1} miw={0} p={10} gap={8} bg={tokens.columnBg} bdrs={8}>
          <Box>
            <StatusBadge status={value} />
          </Box>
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
