import { Card, Text } from '@mantine/core';
import type { Post } from '@/types/post';

export function PostCard({ post, onClick }: { post: Post; onClick: () => void }) {
  return (
    <Card
      component="button"
      type="button"
      onClick={onClick}
      withBorder
      padding={12}
      ta="left"
      w="100%"
      style={{ cursor: 'pointer' }}
    >
      {post.title && (
        <Text span fz={14} fw={500} mb={4}>
          {post.title}
        </Text>
      )}
      <Text span fz={13} lh="18px" c="dimmed" lineClamp={2}>
        {post.content}
      </Text>
      {post.time_ago && (
        <Text span fz={12} c="dimmed" mt={6}>
          Created {post.time_ago}
        </Text>
      )}
    </Card>
  );
}
