export interface Story {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  content?: string;
  coverImage: string;
  authorName: string;
  publishedAt: string;
}

export interface StoriesResponse {
  success: boolean;
  data: Story[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface StoryResponse {
  success: boolean;
  data: Story;
}
