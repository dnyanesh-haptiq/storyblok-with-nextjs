import { storyblokAPI } from "@/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import React from "react";
const client = storyblokAPI();

export default async function page({ params }: { params: { slug: string } }) {
  const response = await client.getStory(`/services/${params.slug}`, {
    version: "draft",
    // resolve_relations: ["services.card", "recipes.card"],
  });

  console.log(response);

  return <StoryblokStory story={response.data.story} />;
  return <></>;
}
