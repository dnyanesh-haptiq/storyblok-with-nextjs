import { Article as ArticleProps } from "@/.storyblok/types/286949511373901/storyblok-components";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function ArticleList({
  articles,
  excludeId,
  isExpanded,
}: {
  articles: ArticleProps[];
  excludeId?: string;
  isExpanded: boolean;
}) {
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 768) {
        setVisibleCount(2);
      } else {
        setVisibleCount(6);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const filteredArticles = articles.filter((a) => a.id != excludeId);
  const visibleArticles = isExpanded
    ? filteredArticles
    : filteredArticles.slice(0, visibleCount);

  return (
    <>
      <ul>
        {visibleArticles.map((b) => {
          const content = b?.content?.blocks?.[0];
          if (!content) return null;

          return (
            <li
              key={b.id}
              className="flex align-top gap-2.5 p-2 border-b border-border-color last:border-b-0"
            >
              {content.image?.filename && (
                <div className="w-[160px] h-[80px] overflow-hidden rounded-sm">
                  <Image
                    src={content.image.filename}
                    alt={content.title}
                    className="w-full h-full object-cover"
                    width={180}
                    height={80}
                  />
                </div>
              )}
              <div className="flex-1">
                <Link
                  href={`/${b.full_slug}`}
                  className="font-bold text-xl mb-2 block"
                >
                  {content.title}
                </Link>
                <div className="text-sm">
                  <Link href="/" className="text-primary font-semibold">
                    {content.author}
                  </Link>{" "}
                  |{" "}
                  <span className="text-drf-gray">
                    {new Date(content.created_at).toDateString()}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
