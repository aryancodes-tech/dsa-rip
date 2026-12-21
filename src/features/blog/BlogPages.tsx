import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import {
  CREATOR_DISPLAY_NAME,
  CREATOR_PORTFOLIO_URL,
  DSA_PRODUCT_DISPLAY_NAME,
} from "@/constants/creator";
import { LOGO_DSA_RIP_HEADER_CLASS, LOGO_DSA_RIP_PATH } from "@/constants/branding";
import { COMPARISONS, COMPARISON_REVIEW_DATE, type Comparison } from "@/data/comparisons";
import { SHEET, TOTAL } from "@/data/sheet";

const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

function BlogShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:px-6"
        >
          <Link
            to="/"
            className={`inline-flex items-center gap-2 rounded-md font-semibold tracking-tight ${focusClass}`}
          >
            <img className={LOGO_DSA_RIP_HEADER_CLASS} src={LOGO_DSA_RIP_PATH} alt="" />
            {DSA_PRODUCT_DISPLAY_NAME}
          </Link>
          <Link
            to="/"
            className={`inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm font-medium hover:bg-muted ${focusClass}`}
          >
            <ArrowLeft className="size-4" aria-hidden />
            A2Z tracker
          </Link>
        </nav>
      </header>
      {children}
      <footer className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-6 text-sm text-muted-foreground sm:px-6">
        <span>
          Built by{" "}
          <a
            href={CREATOR_PORTFOLIO_URL}
            className={`rounded-sm text-foreground underline underline-offset-4 ${focusClass}`}
          >
            {CREATOR_DISPLAY_NAME}
          </a>
        </span>
        <Link
          to="/blog"
          className={`rounded-sm hover:text-foreground hover:underline ${focusClass}`}
        >
          All comparisons
        </Link>
        <Link to="/" className={`rounded-sm hover:text-foreground hover:underline ${focusClass}`}>
          Free A2Z tracker
        </Link>
      </footer>
    </div>
  );
}

function ComparisonCard({ comparison }: { comparison: Comparison }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: comparison.slug }}
      className={`group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/70 sm:p-6 ${focusClass}`}
    >
      <h2 className="font-display text-lg font-semibold leading-snug tracking-tight">
        dsa.rip vs {comparison.competitor}
      </h2>
      <p className="mt-2.5 grow text-sm leading-relaxed text-muted-foreground">
        {comparison.summary}
      </p>
      <div className="mt-5 border-t border-border pt-4">
        <p className="text-xs font-medium text-muted-foreground">
          Choose {comparison.competitor} for
        </p>
        <p className="mt-1 text-sm font-medium">{comparison.bestForTheirs}</p>
      </div>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
        Read comparison <ArrowRight className="size-4 shrink-0" aria-hidden />
      </span>
    </Link>
  );
}

export function BlogIndexPage() {
  return (
    <BlogShell>
      <main className="mx-auto max-w-5xl px-4 pb-14 pt-10 sm:px-6 sm:pt-16">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            DSA sheet comparisons
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Find a coding interview roadmap that fits your experience and time. We compare dsa.rip’s
            independent A2Z tracker with popular practice platforms, shortlists and other progress
            trackers, including where each alternative does better.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-border bg-secondary/55 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-sm font-semibold">Prefer a single A2Z checklist?</p>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Track {TOTAL} rows across {SHEET.length} topics, with visible practice links, solved
              status, notes and revision stars. No account needed.
            </p>
          </div>
          <Link
            to="/"
            className={`inline-flex shrink-0 self-start items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:self-auto ${focusClass}`}
          >
            Open free tracker <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <section aria-label="Platform comparisons" className="mt-8 grid gap-4 md:grid-cols-2">
          {COMPARISONS.map((comparison) => (
            <ComparisonCard key={comparison.slug} comparison={comparison} />
          ))}
        </section>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          These comparisons are published by dsa.rip, not an independent review organization. We
          compare our tracker's current dataset and functionality with each platform's public
          documentation. Pricing, features and problem lists may change.
        </p>
      </main>
    </BlogShell>
  );
}

export function ComparisonPage({ comparison }: { comparison: Comparison }) {
  const related = COMPARISONS.filter((entry) => entry.slug !== comparison.slug);
  return (
    <BlogShell>
      <main className="mx-auto max-w-4xl px-4 pb-14 pt-7 sm:px-6 sm:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground"
        >
          <Link to="/" className={`rounded-sm hover:text-foreground hover:underline ${focusClass}`}>
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link
            to="/blog"
            className={`inline-flex items-center gap-1.5 rounded-sm hover:text-foreground hover:underline ${focusClass}`}
          >
            <BookOpen className="size-3.5" aria-hidden /> Blog
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground" aria-current="page">
            {comparison.competitor}
          </span>
        </nav>
        <article>
          <header className="max-w-3xl">
            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {comparison.title}
            </h1>
            <p className="mt-4 text-sm text-muted-foreground">
              Published by dsa.rip <span aria-hidden>·</span> Reviewed{" "}
              <time dateTime={COMPARISON_REVIEW_DATE}>21 December 2026</time>
            </p>
            <p className="mt-6 text-base leading-relaxed text-foreground sm:text-lg">
              {comparison.summary}
            </p>
          </header>

          <section
            className="mt-8 grid gap-3 sm:grid-cols-2"
            aria-label="Who each tool is best for"
          >
            <div className="rounded-xl border border-primary/50 bg-secondary/60 p-5">
              <h2 className="text-base font-semibold">Choose dsa.rip for</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {comparison.bestForOurs}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="text-base font-semibold">Choose {comparison.competitor} for</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {comparison.bestForTheirs}
              </p>
            </div>
          </section>

          <section aria-labelledby="feature-comparison" className="mt-10">
            <h2
              id="feature-comparison"
              className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
            >
              Feature comparison
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card">
              <table className="w-full table-fixed border-collapse text-left text-xs leading-relaxed sm:text-sm">
                <caption className="sr-only">
                  Comparison of dsa.rip and {comparison.competitor}
                </caption>
                <colgroup>
                  <col className="w-[24%] sm:w-1/4" />
                  <col className="w-[38%] sm:w-[37.5%]" />
                  <col className="w-[38%] sm:w-[37.5%]" />
                </colgroup>
                <thead className="border-b border-border bg-muted">
                  <tr>
                    <th scope="col" className="break-words p-2.5 font-semibold sm:p-4">
                      Feature
                    </th>
                    <th scope="col" className="break-words p-2.5 font-semibold text-primary sm:p-4">
                      dsa.rip
                    </th>
                    <th scope="col" className="break-words p-2.5 font-semibold sm:p-4">
                      {comparison.competitor}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {comparison.rows.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row" className="break-words p-2.5 align-top font-medium sm:p-4">
                        {row.feature}
                      </th>
                      <td className="break-words bg-secondary/25 p-2.5 align-top sm:p-4">
                        {row.ours}
                      </td>
                      <td className="break-words p-2.5 align-top sm:p-4">{row.theirs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="strengths-heading" className="mt-10">
            <h2
              id="strengths-heading"
              className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
            >
              Where each tool is stronger
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { name: "dsa.rip", points: comparison.ours },
                { name: comparison.competitor, points: comparison.theirs },
              ].map(({ name, points }) => (
                <div key={name} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="font-semibold">{name}</h3>
                  <ul className="mt-3 list-disc space-y-2.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-10 space-y-8">
            {comparison.sections.map((section) => (
              <section key={section.heading} className="max-w-[75ch]">
                <h2 className="font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-base leading-[1.8] text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <section className="mt-10 max-w-[75ch]" aria-labelledby="comparison-faq">
            <h2
              id="comparison-faq"
              className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
            >
              Frequently asked questions
            </h2>
            <dl className="mt-4 divide-y divide-border border-y border-border">
              {comparison.questions.map((item) => (
                <div key={item.question} className="py-4">
                  <dt className="font-medium">{item.question}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-10 max-w-[75ch]" aria-labelledby="sources">
            <h2 id="sources" className="font-display text-xl font-semibold tracking-tight">
              Sources and methodology
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We publish this comparison as the maker of dsa.rip. Our claims about dsa.rip use the
              tracker’s bundled dataset and features; competitor details come from the public pages
              below, not a paid-account test. Counts reflect how each product defines its own list;
              link counts measure populated fields, not external link availability. Features and
              access rules may change.
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className={`rounded-sm text-primary underline underline-offset-4 ${focusClass}`}
                >
                  dsa.rip: A2Z tracker and feature details
                </Link>
              </li>
              {comparison.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    className={`inline-flex items-baseline gap-1.5 rounded-sm text-primary underline underline-offset-4 ${focusClass}`}
                  >
                    {source.label}
                    <ExternalLink className="size-3 shrink-0 self-center" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="mt-12 flex flex-col gap-4 rounded-xl border border-primary/40 bg-secondary/60 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Try the A2Z tracker</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Free, no account, and progress stays in your browser.
            </p>
          </div>
          <Link
            to="/"
            className={`inline-flex shrink-0 self-start items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:self-auto ${focusClass}`}
          >
            Open dsa.rip <ArrowRight className="size-4" aria-hidden />
          </Link>
        </aside>
        <nav aria-label="Related comparisons" className="mt-10 border-t border-border pt-6">
          <h2 className="font-display text-xl font-semibold tracking-tight">
            More DSA comparisons
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: item.slug }}
                  className={`flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-3 text-sm font-medium hover:border-primary/70 ${focusClass}`}
                >
                  dsa.rip vs {item.competitor}
                  <ArrowRight className="size-4 shrink-0 text-primary" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </BlogShell>
  );
}
