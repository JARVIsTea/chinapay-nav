import { Link } from "@tanstack/react-router";
import { CheckCircle2, FileText, Phone, HelpCircle, Briefcase, Workflow } from "lucide-react";
import type { BlogPostMeta } from "@/content/blog";

const CHECKLIST = [
  "Внешнеторговый контракт с китайским поставщиком (RU + EN)",
  "Commercial Invoice с реквизитами бенефициара и SWIFT",
  "Packing List и HS-код товара",
  "Агентский договор и счёт от платёжного агента",
  "Постановка контракта на учёт в банке (при сумме от 3 млн ₽)",
  "SWIFT MT103 после оплаты — для подтверждения перевода",
  "Транспортные документы после отгрузки (B/L, AWB, CMR)",
  "ГТД и оплата ввозного НДС при пересечении границы",
];

const HUBS: {
  to: "/services" | "/how-it-works" | "/cases" | "/faq" | "/contacts" | "/blog";
  icon: typeof Briefcase;
  title: string;
  desc: string;
}[] = [
  { to: "/services", icon: Briefcase, title: "Услуги", desc: "Оплата в CNY, Alipay/WeChat, нерезидентский рубль" },
  { to: "/how-it-works", icon: Workflow, title: "Как это работает", desc: "3 шага: агентский счёт → оплата в КНР → закрытие" },
  { to: "/cases", icon: FileText, title: "Кейсы", desc: "Примеры сделок с курсом и сроками" },
  { to: "/faq", icon: HelpCircle, title: "FAQ", desc: "Ответы про валютный контроль, НДС, сроки" },
  { to: "/contacts", icon: Phone, title: "Связаться", desc: "Расчёт по вашему инвойсу за 15 минут" },
];

export function ArticleExtras({
  currentSlug,
  byTag,
}: {
  currentSlug: string;
  byTag: BlogPostMeta[];
}) {
  return (
    <>
      {/* Чек-лист — универсальный для ВЭД-оплаты */}
      <section className="mt-14 rounded-3xl border border-(--color-emerald)/25 bg-(--color-emerald)/5 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-(--color-emerald)">
          <CheckCircle2 className="h-3.5 w-3.5" /> Чек-лист
        </div>
        <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
          Что нужно для оплаты поставщика в Китай
        </h2>
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {CHECKLIST.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[14px] leading-snug text-foreground/85">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-(--color-emerald)" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Внутренняя перелинковка — разделы сайта */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-foreground">Полезные разделы</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HUBS.map(({ to, icon: Icon, title, desc }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-(--color-emerald)/50"
            >
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-(--color-emerald)/10 text-(--color-emerald)">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-foreground group-hover:text-(--color-emerald)">
                  {title}
                </div>
                <div className="mt-0.5 text-xs leading-snug text-muted-foreground">{desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Статьи по теме — по тегам */}
      {byTag.length > 0 && (
        <section className="mt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-foreground">Статьи по теме</h2>
            <Link
              to="/blog"
              className="text-xs font-medium text-(--color-emerald) hover:underline"
            >
              Все статьи →
            </Link>
          </div>
          <ul className="mt-4 grid gap-2">
            {byTag.map((r) => (
              <li key={r.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: r.slug }}
                  className="group flex items-start justify-between gap-4 rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-(--color-emerald)/50"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                      {r.tags.slice(0, 2).join(" · ")} · {r.readingMinutes} мин
                    </div>
                    <div className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-(--color-emerald)">
                      {r.title}
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className="mt-1 shrink-0 text-(--color-emerald) opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {/* hidden ref to satisfy unused import when byTag empty */}
      <span data-current={currentSlug} className="hidden" />
    </>
  );
}
