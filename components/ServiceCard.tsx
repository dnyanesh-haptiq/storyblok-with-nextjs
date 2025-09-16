import { Home } from "@/.storyblok/types/286949511373901/storyblok-components";
import { ISbStoryData } from "@storyblok/react";
import React from "react";

export default function ServiceCard({
  data,
}: {
  data: ISbStoryData<Home> | string;
}) {
  const content =
    typeof data !== "string" && data.content.blocks
      ? data.content.blocks[0]
      : undefined;

  return (
    <div className="p-5 shadow rounded-lg cursor-pointer hover:shadow-xl transition-all duration-200 ease-in-out">
      <h1 className="font-bold text-xl mb-3">{content?.title as string}</h1>
      <p className="text-gray-600">{content?.description as string}</p>
    </div>
  );
}
