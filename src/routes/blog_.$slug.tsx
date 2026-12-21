import { createFileRoute, notFound } from "@tanstack/react-router";
import { ComparisonPage } from "@/features/blog/BlogPages";
import { findComparison } from "@/data/comparisons";
import { buildComparisonHead } from "@/constants/blog-seo";

export const Route = createFileRoute("/blog_/$slug")({
  loader: ({ params }) => {
    const comparison = findComparison(params.slug);
    if (!comparison) throw notFound();
    return comparison;
  },
  head: ({ loaderData }) =>
    loaderData
      ? buildComparisonHead(loaderData)
      : {
          meta: [
            { title: "Comparison not found | dsa.rip" },
            { name: "robots", content: "noindex, follow" },
          ],
        },
  component: ComparisonRoute,
});

function ComparisonRoute() {
  return <ComparisonPage comparison={Route.useLoaderData()} />;
}
