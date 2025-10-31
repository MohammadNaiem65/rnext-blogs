import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return {
    title: "Next JS SSG Page",
    description: "Next JS SSG Page",
  };
}

export default function page() {
  return (
    <section className="flex min-h-[calc(100vh-3.75rem)] flex-col items-center justify-center">
      <h1 className="text-9xl font-semibold">SSG Page</h1>
      <p className="mt-6 w-2/5 text-center text-xl font-medium text-gray-600">
        Next.js supports Static Site Generation (SSG) out-of-the-box, allowing
        developers to pre-render pages as static HTML files at build time, which
        enhances performance and SEO.
      </p>
    </section>
  );
}
