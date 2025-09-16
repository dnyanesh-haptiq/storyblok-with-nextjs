import { Home } from "@/.storyblok/types/286949511373901/storyblok-components";
import { ISbStoryData } from "@storyblok/react";
import Image from "next/image";
import React from "react";

export default function RecipeCard({
  data,
}: {
  data: ISbStoryData<Home> | string;
}) {
  const content =
    typeof data !== "string" && data.content.blocks
      ? data.content.blocks[0]
      : undefined;

  return (
    <div className="rounded-sm overflow-hidden">
      <div className="w-96 h-100 relative">
        <Image
          src={(content?.image?.filename as string) || ""}
          alt=""
          className="w-full h-full object-fit-cover"
        />
        <div className="absolute bottom-0 left-0 bg-green-900 px-6 py-3 rounded-tr-2xl">
          <h1 className="font-semibold text-white text-2xl">
            {content?.title as string}
          </h1>
        </div>
      </div>
    </div>
  );
}
