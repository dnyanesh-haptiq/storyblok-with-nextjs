import { storyblokAPI } from "@/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import { draftMode } from "next/headers";

const client = storyblokAPI();

export default async function Homepage() {
  const { isEnabled } = await draftMode();

  const response = await client.getStory(
    "homepage-story",
    {
      version: "draft",
      resolve_relations: ["services.card", "recipes.card"],
    },
    {
      cache: "force-cache",
    }
  );

  return <StoryblokStory story={response.data.story} />;
}
