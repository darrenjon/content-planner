import { keepPreviousData, skipToken, useQuery } from '@tanstack/react-query';
import { getPlatformLimits } from '@/api/posts';
import { queryKeys } from '@/lib/queryKeys';
import type { Platform } from '@/types/post';

export function usePlatformLimits(text: string, platforms: Platform[]) {
  return useQuery({
    queryKey: queryKeys.platformLimits(text, platforms),
    queryFn: platforms.length === 0 ? skipToken : () => getPlatformLimits(text, platforms),
    retry: false,
    placeholderData: keepPreviousData,
  });
}
