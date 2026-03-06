import Image from "next/image";

interface ArticleProps {
  headline: string;
  subheadline?: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  imageCaption: string;
  imageCredit: string;
  content: string[];
}

export default function Article({
  headline,
  subheadline,
  author,
  date,
  readTime,
  imageUrl,
  imageCaption,
  imageCredit,
  content,
}: ArticleProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight mb-4">
          {headline}
        </h1>
        {subheadline && (
          <p className="text-xl text-gray-600 font-light mb-6">{subheadline}</p>
        )}
        
        {/* Meta info */}
        <div className="border-t border-b border-gray-300 py-4">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="font-semibold text-gray-900">By {author}</span>
            <span className="text-gray-500">{date}</span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-500">{readTime}</span>
          </div>
        </div>
      </header>

      {/* Main Image */}
      <figure className="mb-8">
        <div className="relative w-full aspect-video bg-gray-100 overflow-hidden">
          <Image
            src={imageUrl}
            alt={imageCaption}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
          />
        </div>
        <figcaption className="mt-3">
          <p className="text-sm text-gray-600">{imageCaption}</p>
          <p className="text-xs text-gray-500 mt-1">{imageCredit}</p>
        </figcaption>
      </figure>

      {/* Article Content */}
      <div className="prose prose-lg max-w-none">
        {content.map((paragraph, index) => (
          <p
            key={index}
            className={`text-gray-800 leading-relaxed mb-6 ${
              index === 0 ? "text-xl font-medium" : ""
            } ${index === 1 ? "first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-[-6px]" : ""}`}
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Article Footer */}
      <footer className="mt-12 pt-6 border-t border-gray-300">
        <div className="flex flex-wrap gap-2 text-sm text-gray-600">
          <span className="font-semibold">Topics:</span>
          <a href="/technology" className="hover:underline">Technology</a>
          <span>•</span>
          <a href="/business" className="hover:underline">Business</a>
          <span>•</span>
          <a href="/innovation" className="hover:underline">Innovation</a>
        </div>
      </footer>
    </article>
  );
}
