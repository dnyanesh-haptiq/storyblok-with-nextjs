"use client";
import {
  Article as ArticleProps,
  Articles as ArticlesProps,
} from "@/.storyblok/types/286949511373901/storyblok-components";
import React, { useState, useEffect } from "react";
import FeaturedArticle from "./FeaturedArticle";
import { constants } from "@/constants/constants";
import ArticleList from "./ArticleList";

export default function Articles({ blok }: { blok: ArticlesProps }) {
  const { VIEW_LESS, VIEW_MORE } = constants;
  const { title, blocks } = blok;
  const [isExpanded, setIsExpanded] = useState(false);
  const [isButtonVisible, setButtonVisible] = useState(false);

  useEffect(() => {
    if (blocks && blocks?.length > 6) {
      setButtonVisible(true);
    }
  }, [blocks]);

  const [featuredArticleId, setFeaturedArticleId] = useState<string>("");

  const [featuredArticle, setFeaturedArticle] = useState<
    ArticleProps | undefined
  >(undefined);

  useEffect(() => {
    const article = blocks?.find((b) => b.id == featuredArticleId);
    setFeaturedArticle(article);
  }, [featuredArticleId, blocks]);

  return (
    <>
      <label htmlFor="story" className="font-bold">
        Select News:
      </label>
      <select
        name="story"
        id="story"
        onChange={(e) => setFeaturedArticleId(e.target.value)}
        value={featuredArticleId}
      >
        <option value="" disabled>
          -- Select an article --
        </option>
        {blocks?.map((b) => (
          <option value={b.id} key={b.id}>
            {b.name}
          </option>
        ))}
      </select>

      <section className="sm:max-w-[375px] md:max-w-[768px] lg:max-w-[1348px] mx-auto p-4 md:p-8">
        <div className="rounded-lg overflow-hidden shadow-drf border border-border-color mt-4">
          <header className="bg-linear-to-t from-dark-blue to-light-blue">
            <h1 className="text-2xl font-bold text-white py-2.5 px-6 capitalize">
              {title}
            </h1>
          </header>

          <div className="bg-white px-6 py-4 grid lg:grid-cols-2 gap-x-8">
            <div>
              {featuredArticle && <FeaturedArticle article={featuredArticle} />}
            </div>
            <div>
              <ArticleList articles={blocks} excludeId={featuredArticleId} />
            </div>
          </div>

          {isButtonVisible && (
            <button
              className="flex items-center text-primary font-semibold cursor-pointer capitalize mx-auto mb-4"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? VIEW_LESS : VIEW_MORE}
            </button>
          )}
        </div>
      </section>
    </>
  );
}
