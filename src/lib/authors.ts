/**
 * Named blog authors. A post sets `author: "<name>"` in its frontmatter; the
 * role shown under the name and the `jobTitle` in the Article schema come from
 * here. Any other author string (including "StartMessaging Team") has no role.
 */
export interface BlogAuthor {
  role: string;
}

export const BLOG_AUTHORS: Record<string, BlogAuthor> = {
  'Madhav Dadhich': { role: 'Founder' },
  'Bhanu Prakash Mahant': { role: 'Co-founder' },
};

export function authorRole(name?: string): string | undefined {
  return name ? BLOG_AUTHORS[name]?.role : undefined;
}
