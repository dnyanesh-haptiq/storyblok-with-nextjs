import { storyblokAPI } from "@/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import React from "react";

const client = storyblokAPI();

export default async function page() {
  const response = await client.getStory("articles_story", {
    resolve_relations: ["articles.blocks"],
  });

  const story = response.data.story;

  return (
    <StoryblokStory
      story={story}
      bridgeOptions={{ resolveRelations: ["articles.blocks"] }}
    />
  );
}
