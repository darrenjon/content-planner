export type Status = 'idea' | 'draft' | 'ready' | 'published';

export type Platform = 'x' | 'threads' | 'linkedin' | 'instagram' | 'facebook';

export type Post = {
  id: number;
  title: string;
  content: string;
  status: Status;
  platforms: Platform[];
  time_ago: string | null;
};

export type PostDetail = Post & { created_readable: string | null };

export type PostInput = Pick<Post, 'title' | 'content' | 'status' | 'platforms'>;

export type TextStats = { characters: number; words: number };

export type PlatformLimit = {
  platform: Platform;
  limit: number;
  remaining: number;
  within_limit: boolean;
};
