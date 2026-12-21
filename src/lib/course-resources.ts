import { getAllPosts, PostData } from '@/lib/markdown';

export interface CourseResource {
  id: string;
  title: string;
  group: string;
  group_order: number;
  order: number;
  excerpt?: string;
}

export interface CourseResourceGroup {
  title: string;
  group_order: number;
  description?: string;
  items: CourseResource[];
}

export function getCourseResources(): CourseResource[] {
  return getAllPosts('resources')
    .filter(
      (post) =>
        post.draft !== 1 &&
        !post.excluded &&
        post.no_render !== 1 &&
        post.hide_from_list !== 1 &&
        post.id !== 'overview'
    )
    .map((post) => ({
      id: post.id,
      title: post.title || post.id.charAt(0).toUpperCase() + post.id.slice(1).replace(/-/g, ' '),
      group: (post as PostData & { group?: string }).group || 'Other',
      group_order: (post as PostData & { group_order?: number }).group_order ?? 999,
      order: (post as PostData & { order?: number }).order ?? 999,
      excerpt: post.excerpt,
    }))
    .sort((a, b) => {
      if (a.group_order !== b.group_order) return a.group_order - b.group_order;
      if (a.group !== b.group) return a.group.localeCompare(b.group);
      return a.order - b.order;
    });
}

export function getCourseResourceGroups(): CourseResourceGroup[] {
  const groups = new Map<string, CourseResourceGroup>();

  getCourseResources().forEach((resource) => {
    if (!groups.has(resource.group)) {
      groups.set(resource.group, {
        title: resource.group,
        group_order: resource.group_order,
        items: [],
      });
    }
    groups.get(resource.group)!.items.push(resource);
  });

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      items: [...group.items].sort((a, b) => a.order - b.order),
      description: group.items.find((item) => item.excerpt)?.excerpt,
    }))
    .sort((a, b) => {
      if (a.group_order !== b.group_order) return a.group_order - b.group_order;
      return a.title.localeCompare(b.title);
    });
}
