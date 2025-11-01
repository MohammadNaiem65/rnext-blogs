import Link from "next/link";

export default function Navbar() {
  return (
    <header className="body-font text-gray-600">
      <div className="container mx-auto flex flex-col flex-wrap items-center justify-between p-5 md:flex-row">
        <Link
          href="/"
          className="title-font mb-4 flex items-center font-medium text-gray-900 md:mb-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            className="h-10 w-10 rounded-full bg-indigo-500 p-2 text-white"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
          </svg>
          <span className="ml-3 text-xl text-white">Next.js Caching</span>
        </Link>

        <nav className="flex flex-wrap items-center justify-center text-base">
          <Link
            href="/ssg"
            prefetch={false}
            className="mr-5 duration-300 hover:text-white"
          >
            SSG
          </Link>
          <Link
            href="/isr"
            prefetch={false}
            className="mr-5 duration-300 hover:text-white"
          >
            ISR
          </Link>
          <Link
            href="/ssr"
            prefetch={false}
            className="mr-5 duration-300 hover:text-white"
          >
            SSR
          </Link>
        </nav>
      </div>
    </header>
  );
}
