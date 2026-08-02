import { Link, createLazyFileRoute, getRouteApi } from "@tanstack/react-router";
import { PageLayout } from "@/components/landing/PageLayout";
import { ArticleExtras } from "@/components/blog/ArticleExtras";
import { getRelated, getRelatedByTags } from "@/content/blog";
import { renderSections } from "@/content/blog-render";
import { getCoreContent } from "@/content/blog-core";

const routeApi = getRouteApi("/blog/$slug");

export const Route = createLazyFileRoute("/blog/$slug")({
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post, data } = routeApi.useLoaderData();
  const related = getRelated(post.related);
  const byTag = getRelatedByTags(
    post.slug,
    post.tags,
    related.map((r) => r.slug),
    6,
  );
  const dateLabel = new Date(post.updated ?? post.date).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const body = data ? renderSections(data, post.slug) : getCoreContent(post.slug);

  return (
    <PageLayout
      breadcrumbs={[
        { label: "Главная", to: "/" },
        { label: "Блог", to: "/blog" },
        { label: post.title },
      ]}
    >
      <article className="container-page max-w-3xl pt-6 pb-20">
        <header>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {post.tags.map((t: string) => (
              <span
                key={t}
                className="rounded-full bg-(--color-emerald)/10 px-2.5 py-1 text-(--color-emerald)"
              >
                {t}
              </span>
            ))}
            <span>· {post.readingMinutes} мин чтения</span>
            <span>· {dateLabel}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            {post.h1}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
        </header>

        <figure className="mt-8 overflow-hidden rounded-3xl border border-border">
          <img
            src={post.cover}
            alt={post.coverAlt}
            width={1024}
            height={640}
            fetchPriority="high"
            decoding="async"
            className="aspect-[16/10] w-full object-cover"
          />
        </figure>

        <div className="mt-2">{body}</div>

        <ArticleExtras currentSlug={post.slug} byTag={byTag} />

        {related.length > 0 && (
          <aside className="mt-16 border-t border-border pt-10">
            <h2 className="font-display text-xl font-bold text-foreground">Читайте также</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to="/blog/$slug"
                  params={{ slug: r.slug }}
                  className="group flex gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-(--color-emerald)/50"
                >
                  <img
                    src={r.cover}
                    alt={r.coverAlt}
                    loading="lazy"
                    decoding="async"
                    width={120}
                    height={80}
                    className="h-20 w-28 flex-shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      {r.tags[0]} · {r.readingMinutes} мин
                    </div>
                    <div className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-(--color-emerald)">
                      {r.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        )}
      </article>
    </PageLayout>
  );
}
