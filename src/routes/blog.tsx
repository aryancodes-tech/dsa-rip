import { createFileRoute } from "@tanstack/react-router";
import { BlogIndexPage } from "@/features/blog/BlogPages";
import { buildBlogIndexHead } from "@/constants/blog-seo";

export const Route = createFileRoute("/blog")({
  head: buildBlogIndexHead,
  component: BlogIndexPage,
});
