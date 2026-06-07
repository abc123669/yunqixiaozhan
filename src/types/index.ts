/** 用户 */
export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
  followerCount: number;
  followingCount: number;
  isFollowing: boolean;
}

/** 动态 */
export interface Moment {
  id: string;
  authorId: string;
  author: User;
  content: string;
  images: string[];
  video?: string;
  tags: string[];
  privacy: 'public' | 'followers' | 'private';
  location?: string;
  likeCount: number;
  commentCount: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt: string;
}

/** 评论 */
export interface Comment {
  id: string;
  momentId: string;
  authorId: string;
  author: User;
  content: string;
  parentId: string | null;
  replies?: Comment[];
  createdAt: string;
  updatedAt: string;
}

/** 认证 */
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

/** 分页 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

/** API 错误 */
export interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
}