import { Badge, Box } from '@mantine/core';
import { STATUSES } from '@/features/posts/statuses';
import { statusColors } from '@/theme';
import type { Status } from '@/types/post';

export function StatusBadge({ status }: { status: Status }) {
  const colors = statusColors[status];
  const label = STATUSES.find((s) => s.value === status)?.label;

  return (
    <Badge
      component="span"
      leftSection={<Box component="span" w={6} h={6} bdrs="50%" bg={colors.dot} />}
      radius="lg"
      bg={colors.bg}
      c={colors.text}
      tt="none"
      fz={12}
      fw={500}
      h="auto"
      px={8}
      py={3}
    >
      {label}
    </Badge>
  );
}
