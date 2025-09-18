import { Article } from "@/.storyblok/types/286949511373901/storyblok-components";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function FeaturedArticle({ article }: { article: Article }) {
  const content = article?.content?.blocks[0];

  if (!content) {
    console.log(article);
    throw new Error("No content found");
  }
  return (
    <>
      <div className="w-full h-[400px] overflow-hidden rounded-sm">
        <Image
          src={content.image.filename}
          alt="article featured image"
          className="w-full h-full object-cover"
          width={600}
          height={400}
        />
      </div>
      <div className="my-2 text-sm">
        <Link href={"/"} className="text-primary font-semibold">
          {content.author}
        </Link>{" "}
        |{" "}
        <span className="text-drf-gray">
          {new Date(content.created_at).toDateString()}
        </span>
      </div>
      <Link href={`/${article.full_slug}`} className="font-bold text-xl">
        {content.title}
      </Link>
      <p className="font-normal leading-5 mb-2.5 text-justify">
        {content.description}{" "}
        <Link
          href={"/"}
          className="flex items-center text-[#0066CC] font-semibold cursor-pointer capitalize mx-auto"
        >
          Read more
        </Link>
      </p>
    </>
  );
}
