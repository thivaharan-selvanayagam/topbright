export type {
  BlogCta,
  BlogFaq,
  BlogPost,
  BlogSection,
} from "./blogTypes";

import { blogsPart1 } from "./blogsPart1";
import { blogsPart2 } from "./blogsPart2";
import { blogsExtra200 } from "./blogsExtra200";
import type { BlogPost } from "./blogTypes";

export const BLOG_POSTS: BlogPost[] = [
  ...blogsPart1,
  ...blogsPart2,
  ...blogsExtra200,
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
