// Тонкий фасад: только метаданные + хелперы. Тела статей грузятся отдельными чанками.
export type { BlogPost, BlogPostMeta, ContentModule } from "./blog-types";
export { BLOG_POSTS, getPost, getRelated, getRelatedByTags } from "./blog-meta";
