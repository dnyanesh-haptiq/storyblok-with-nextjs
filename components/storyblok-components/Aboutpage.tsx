import React from "react";

import { storyblokAPI } from "@/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";

const client = storyblokAPI();

export default async function Aboutpage() {
  const response = await client.getStory("about_story");
  return <StoryblokStory story={response.data.story} />;
}
