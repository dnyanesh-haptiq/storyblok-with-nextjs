import { storyblokAPI } from "@/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import { draftMode } from "next/headers";

const client = storyblokAPI();

export default async function Servicespage() {
  const { isEnabled } = await draftMode();
  const response = await client.getStory(`services`, {
    version: isEnabled ? "draft" : "published",
    resolve_relations: ["services.card", "recipes.card"],
  });

  console.log(response);

  return <StoryblokStory story={response.data.story} />;
}
