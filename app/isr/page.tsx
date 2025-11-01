import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return {
    title: "Next JS ISR Page",
    description: "Next JS ISR Page",
  };
}

export default async function page() {
  const res = await fetch("http://localhost:3000/api?page=ISR", {
    next: {
      revalidate: 120,
    },
  });
  await res.json();

  const currentTime = new Date().toLocaleString();

  return (
    <section className="flex min-h-[calc(100vh-3.75rem)] flex-col items-center justify-center">
      <h1 className="text-9xl font-semibold">ISR Page</h1>
      <h3 className="mt-6 text-4xl font-semibold">{currentTime}</h3>

      <p className="mt-3 w-2/5 text-center text-xl font-medium text-gray-600">
        Incremental Static Regeneration (ISR) allows developers to pre-render
        pages as static HTML files at build time like SSG and regenerate them on
        interval.
      </p>
    </section>
  );
}
