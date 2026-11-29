import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const getPublishedPosts = async (): Promise<Post[]> =>
  (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

export const getTopics = (posts: Post[]) => {
  const topics = new Map<string, { name: string; slug: string; posts: Post[] }>();
  for (const post of posts) {
    const name = post.data.category;
    const slug = slugify(name);
    const topic = topics.get(slug) ?? { name, slug, posts: [] };
    topic.posts.push(post);
    topics.set(slug, topic);
  }
  return [...topics.values()];
};

// Lowercased plain text used by the client-side search on the home page.
export const searchText = (post: Post) =>
  [post.data.title, post.data.abstract, post.data.category, ...post.data.tags, post.body ?? '']
    .join(' ')
    .replace(/[#*_`>\[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .toLowerCase();
