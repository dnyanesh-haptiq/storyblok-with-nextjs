"use client";
import { PropsWithChildren } from "react";
import { storyblokAPI } from "@/storyblok";
export const StoryblokProvider = ({ children }: PropsWithChildren) => {
  storyblokAPI();
  return children;
};
