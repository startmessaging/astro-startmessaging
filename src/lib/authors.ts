/**
 * Named blog authors. A post sets `author: "<name>"` in its frontmatter; the
 * role shown under the name, the `jobTitle` in the Article schema and the
 * /authors/<slug> page come from here. Any other author string (including
 * "StartMessaging Team") has no role and no author page.
 */
export interface BlogAuthor {
  slug: string;
  role: string;
  /** Site-relative author page path. */
  url: string;
  sameAs: string[];
  bio: string;
}

export const BLOG_AUTHORS: Record<string, BlogAuthor> = {
  'Madhav Dadhich': {
    slug: 'madhav-dadhich',
    role: 'Co-founder',
    url: '/authors/madhav-dadhich',
    sameAs: ['https://www.linkedin.com/in/madhavdadhich/'],
    bio: 'Madhav co-founded StartMessaging and leads product and engineering, from the template builder and shared inbox to the developer API.',
  },
  'Bhanu Prakash Mahant': {
    slug: 'bhanu-prakash-mahant',
    role: 'Co-founder',
    url: '/authors/bhanu-prakash-mahant',
    sameAs: ['https://www.linkedin.com/in/bhanupm/'],
    bio: 'Bhanu co-founded StartMessaging and writes about business, compliance and market topics for messaging teams.',
  },
};

export function authorRole(name?: string): string | undefined {
  return name ? BLOG_AUTHORS[name]?.role : undefined;
}

export function authorInfo(name?: string): BlogAuthor | undefined {
  return name ? BLOG_AUTHORS[name] : undefined;
}
