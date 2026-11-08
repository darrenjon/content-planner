import apiClient from '@/lib/apiClient';
import type { Post, PostInput } from '@/types/post';

export const getPosts = () => apiClient.get('posts').json<Post[]>();

export const createPost = (input: PostInput) =>
  apiClient.post('posts', { json: input }).json<Post>();

export const updatePost = (id: number, input: PostInput) =>
  apiClient.put(`posts/${id}`, { json: input }).json<Post>();
