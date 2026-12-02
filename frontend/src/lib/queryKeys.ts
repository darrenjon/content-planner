import type { Platform } from '@/types/post';

export const queryKeys = {
  posts: ['posts'] as const,
  post: (id?: number) => ['posts', id] as const,
  textStats: (text: string) => ['text-stats', text] as const,
  platformLimits: (text: string, platforms: Platform[]) =>
    ['platform-limits', text, platforms] as const,
};
