import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getTextStats } from '@/api/posts';
import { queryKeys } from '@/lib/queryKeys';

export function useTextStats(text: string) {
  return useQuery({
    queryKey: queryKeys.textStats(text),
    queryFn: () => getTextStats(text),
    retry: false,
    // Keep the last counts while the next text loads, so the line doesn't flicker.
    placeholderData: keepPreviousData,
  });
}
