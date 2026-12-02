import apiClient from '@/lib/apiClient';
import type { Platform, PlatformLimit, Post, PostDetail, PostInput, TextStats } from '@/types/post';

export const getPosts = () => apiClient.get('posts').json<Post[]>();

export const getPost = (id: number) => apiClient.get(`posts/${id}`).json<PostDetail>();

export const createPost = (input: PostInput) =>
  apiClient.post('posts', { json: input }).json<Post>();

export const updatePost = (id: number, input: PostInput) =>
  apiClient.put(`posts/${id}`, { json: input }).json<Post>();

export const getTextStats = (text: string) =>
  apiClient.post('text-stats', { json: { text } }).json<TextStats>();

export const getPlatformLimits = (text: string, platforms: Platform[]) =>
  apiClient.post('platform-limit', { json: { text, platforms } }).json<PlatformLimit[]>();
