import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageLayout } from "@/components/landing/PageLayout";
import { getPost } from "@/content/blog";
import { breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    // Тело статьи грузится отдельным чанком только для нужного модуля.
    if (post.mod === "generated") {
      const m = await import("@/content/blog-generated");
      return { post, data: m.getPostData(post.slug) };
    }
    if (post.mod === "vtb") {
      const m = await import("@/content/blog-vtb");
      return { post, data: m.getPostData(post.slug) };
    }
    if (post.mod === "banks") {
      const m = await import("@/content/blog-banks");
      return { post, data: m.getPostData(post.slug) };
    }
    return { post, data: undefined };
  },

  head: ({ params, loaderData }) => {
    const post = loaderData?.post ?? getPost(params.slug);
    if (!post) {
      return { meta: [{ title: "Статья не найдена — Pay to China" }] };
    }
    const url = `${SITE_URL}/blog/${post.slug}`;
    const image = `${SITE_URL}${post.cover}`;
    return {
      meta: [
        { title: `${post.title} — Pay to China` },
        { name: "description", content: post.description },
        { name: "keywords", content: post.keywords },
        { name: "author", content: "Pay to China" },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: image },
        { property: "article:published_time", content: post.date },
        { property: "article:modified_time", content: post.updated ?? post.date },
        { property: "article:section", content: post.tags[0] ?? "ВЭД" },
        ...post.tags.map((t) => ({ property: "article:tag", content: t })),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.title },
        { name: "twitter:description", content: post.description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            image: [image],
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            author: { "@type": "Organization", name: "Pay to China", url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "Pay to China",
              url: SITE_URL,
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/favicon.svg`,
              },
            },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            keywords: post.keywords,
            inLanguage: "ru-RU",
            articleSection: post.tags.join(", "),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Главная", path: "/" },
              { name: "Блог", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <PageLayout
      breadcrumbs={[
        { label: "Главная", to: "/" },
        { label: "Блог", to: "/blog" },
        { label: "Не найдено" },
      ]}
    >
      <section className="container-page py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground">Статья не найдена</h1>
        <p className="mt-3 text-muted-foreground">
          Возможно, материал переехал. Загляните в{" "}
          <Link to="/blog" className="text-(--color-emerald) underline">
            список статей
          </Link>
          .
        </p>
      </section>
    </PageLayout>
  ),
  errorComponent: ({ error, reset }) => (
    <PageLayout
      breadcrumbs={[
        { label: "Главная", to: "/" },
        { label: "Блог", to: "/blog" },
        { label: "Ошибка" },
      ]}
    >
      <section className="container-page py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Не удалось загрузить статью
        </h1>
        <p className="mt-3 text-muted-foreground">{error instanceof Error ? error.message : String(error)}</p>
        <button
          onClick={reset}
          className="mt-6 rounded-full bg-(--color-emerald) px-5 py-2 text-sm font-semibold text-white"
        >
          Попробовать снова
        </button>
      </section>
    </PageLayout>
  ),
});
