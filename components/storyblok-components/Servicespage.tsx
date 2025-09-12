import { storyblokAPI } from "@/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import { draftMode } from "next/headers";

const client = storyblokAPI();

export default async function Servicespage() {
  const { isEnabled } = await draftMode();
  const response = await client.get(`/services/service-1`, {
    version: isEnabled ? "draft" : "published",
    // resolve_relations: ["services.card", "recipes.card"],
  });

  console.log(response);

  return <StoryblokStory story={response.data.story} />;
}
