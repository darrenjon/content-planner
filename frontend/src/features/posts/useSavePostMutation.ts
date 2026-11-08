import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPost, updatePost } from '@/api/posts';
import { queryKeys } from '@/lib/queryKeys';
import type { Post, PostInput } from '@/types/post';

type SaveVariables = { id?: number; input: PostInput };

export function useSavePostMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: SaveVariables) =>
      id === undefined ? createPost(input) : updatePost(id, input),
    onSuccess: (saved, { id }) => {
      queryClient.setQueryData<Post[]>(queryKeys.posts, (posts = []) =>
        id === undefined ? [...posts, saved] : posts.map((p) => (p.id === saved.id ? saved : p)),
      );
    },
  });
}
