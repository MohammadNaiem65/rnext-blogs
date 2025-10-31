import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return {
    title: "Next JS SSR Page",
    description: "Next JS SSR Page",
  };
}

export default async function page() {
  const res = await fetch("http://localhost:3000/api?page=SSR", {
    cache: "no-store",
  });
  await res.json();

  return (
    <section className="flex min-h-[calc(100vh-3.75rem)] flex-col items-center justify-center">
      <h1 className="text-9xl font-semibold">SSR Page</h1>
      <p className="mt-6 w-2/5 text-center text-xl font-medium text-gray-600">
        Server Side Rendered (SSR) pages are always rendered on the server on
        demand (each time requested by a user).
      </p>
    </section>
  );
}
