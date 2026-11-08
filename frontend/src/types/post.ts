export type Status = 'idea' | 'draft' | 'ready' | 'published';

export type Post = {
  id: number;
  title: string;
  content: string;
  status: Status;
};

export type PostInput = Omit<Post, 'id'>;
