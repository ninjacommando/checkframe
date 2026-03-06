import Image from "next/image";
import Link from "next/link";

export interface Article {
	id: string;
	title: string;
	subtitle?: string;
	author: string;
	timestamp: string;
	category: "world" | "technology" | "science" | "politics" | "business";
	imageUrl: string;
	summary: string;
	content: string;
	isBreaking?: boolean;
	isFeatured?: boolean;
}

interface ArticleCardProps {
	article: Article;
	variant?: "standard" | "featured" | "compact" | "horizontal";
}

export default function ArticleCard({ article, variant = "standard" }: ArticleCardProps) {
	const categoryColors = {
		world: "bg-red-600",
		technology: "bg-blue-600",
		science: "bg-green-600",
		politics: "bg-purple-600",
		business: "bg-yellow-600",
	};

	if (variant === "featured") {
		return (
			<Link href={`/article/${article.id}`} className="group block">
				<article className="relative">
					<div className="relative aspect-[16/10] overflow-hidden rounded-sm">
						<Image
							src={article.imageUrl}
							alt={article.title}
							fill
							className="object-cover transition-transform duration-300 group-hover:scale-105"
						/>
					</div>
					{article.isBreaking && (
						<span className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider">
							Breaking
						</span>
					)}
					<div className="mt-4">
						<span className={`${categoryColors[article.category]} text-white px-2 py-0.5 text-xs font-medium uppercase`}>
							{article.category}
						</span>
						<h2 className="mt-2 text-3xl md:text-4xl font-serif font-bold text-gray-900 group-hover:text-gray-700 leading-tight">
							{article.title}
						</h2>
						{article.subtitle && (
							<p className="mt-2 text-lg text-gray-600 font-serif leading-relaxed">{article.subtitle}</p>
						)}
						<p className="mt-3 text-gray-700 leading-relaxed max-w-3xl">{article.summary}</p>
						<div className="mt-4 flex items-center text-sm text-gray-500">
							<span className="font-medium text-gray-700">{article.author}</span>
							<span className="mx-2">•</span>
							<time>{article.timestamp}</time>
						</div>
					</div>
				</article>
			</Link>
		);
	}

	if (variant === "horizontal") {
		return (
			<Link href={`/article/${article.id}`} className="group block">
				<article className="flex gap-4">
					<div className="relative w-32 h-24 flex-shrink-0 overflow-hidden rounded-sm">
						<Image
							src={article.imageUrl}
							alt={article.title}
							fill
							className="object-cover transition-transform duration-300 group-hover:scale-105"
						/>
					</div>
					<div className="flex-1 min-w-0">
						<span className={`${categoryColors[article.category]} text-white px-2 py-0.5 text-xs font-medium uppercase`}>
							{article.category}
						</span>
						<h3 className="mt-1 text-base font-serif font-bold text-gray-900 group-hover:text-gray-700 leading-snug line-clamp-2">
							{article.title}
						</h3>
						<div className="mt-2 flex items-center text-xs text-gray-500">
							<time>{article.timestamp}</time>
						</div>
					</div>
				</article>
			</Link>
		);
	}

	if (variant === "compact") {
		return (
			<Link href={`/article/${article.id}`} className="group block">
				<article>
					<span className={`${categoryColors[article.category]} text-white px-2 py-0.5 text-xs font-medium uppercase`}>
						{article.category}
					</span>
					<h3 className="mt-2 text-sm font-serif font-bold text-gray-900 group-hover:text-gray-700 leading-snug">
						{article.title}
					</h3>
					<div className="mt-1 flex items-center text-xs text-gray-500">
						<time>{article.timestamp}</time>
					</div>
				</article>
			</Link>
		);
	}

	// Standard variant
	return (
		<Link href={`/article/${article.id}`} className="group block">
			<article>
				<div className="relative aspect-[4/3] overflow-hidden rounded-sm">
					<Image
						src={article.imageUrl}
						alt={article.title}
						fill
						className="object-cover transition-transform duration-300 group-hover:scale-105"
					/>
				</div>
				<div className="mt-3">
					<span className={`${categoryColors[article.category]} text-white px-2 py-0.5 text-xs font-medium uppercase`}>
						{article.category}
					</span>
					<h3 className="mt-2 text-lg font-serif font-bold text-gray-900 group-hover:text-gray-700 leading-snug">
						{article.title}
					</h3>
					<p className="mt-2 text-sm text-gray-600 line-clamp-3 leading-relaxed">{article.summary}</p>
					<div className="mt-3 flex items-center text-xs text-gray-500">
						<span className="font-medium text-gray-700">{article.author}</span>
						<span className="mx-2">•</span>
						<time>{article.timestamp}</time>
					</div>
				</div>
			</article>
		</Link>
	);
}
