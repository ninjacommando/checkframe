import Link from "next/link";
import Header from "./header";
import Footer from "./footer";

const articles = [
  {
    title: "Next.js 16 Arrives with Turbopack as Default",
    excerpt: "The latest version brings significant performance improvements with Rust-based tooling...",
    author: "Tech Desk",
    readTime: "5 min read",
    href: "/article/nextjs-16",
  },
  {
    title: "Cloudflare Workers: The Edge Computing Revolution",
    excerpt: "Developers are increasingly choosing serverless edge deployment for global applications...",
    author: "Staff Reporter",
    readTime: "3 min read",
    href: "/article/cloudflare-workers",
  },
];

const trending = [
  { title: "TypeScript 6.0 Released with New Features", href: "/article/typescript-6" },
  { title: "React Server Components Adoption Grows", href: "/article/rsc-adoption" },
  { title: "AI Tools Transform Development Workflows", href: "/article/ai-tools" },
  { title: "Web Performance Best Practices for 2026", href: "/article/perf-2026" },
  { title: "The Rise of Edge Databases", href: "/article/edge-db" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12 flex-grow">
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {/* Main articles */}
          <div className="md:col-span-2">
            {articles.map((article, index) => (
              <article
                key={article.href}
                className={`mb-6 md:mb-8 ${index > 0 ? "border-t border-gray-200 pt-6 md:pt-8" : ""}`}
              >
                <Link href={article.href}>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-3 hover:underline">
                    {article.title}
                  </h2>
                </Link>
                <p className="text-gray-600 mb-3 md:mb-4 line-clamp-2">{article.excerpt}</p>
                <span className="text-xs text-gray-500">
                  By {article.author} • {article.readTime}
                </span>
              </article>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="border-t md:border-t-0 md:border-l border-gray-200 pt-6 md:pt-0 md:pl-6 md:ml-8">
            <h3 className="font-bold text-gray-900 mb-4 text-lg">Trending</h3>
            <ol className="space-y-3 md:space-y-4">
              {trending.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-700 hover:underline line-clamp-2 block"
                  >
                    <span className="font-semibold mr-2">{index + 1}.</span>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
