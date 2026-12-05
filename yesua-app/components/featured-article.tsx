"use client";

import Image from "next/image";

interface FeaturedArticleProps {
  title: string;
  image?: string;
  imagePosition?: string;
  excerpt: string;
}

export function FeaturedArticle({ title, image, imagePosition = "center", excerpt }: FeaturedArticleProps) {
  return (
    <article className="group bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative w-full h-48 bg-softSage overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            style={{ objectPosition: imagePosition }}
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-deepTeal text-sm font-medium px-4 text-center">
            ናታ Wellbeing
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-medium text-deepCharcoal mb-2">{title}</h3>
        <p className="text-sm text-zinc-500 mb-3">{excerpt}</p>
        <a
          href="#"
          className="text-deepTeal font-medium underline underline-offset-2 text-sm"
          aria-label={`Read full article: ${title}`}
        >
          Read more
        </a>
      </div>
    </article>
  );
}