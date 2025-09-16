import React from "react";
import RecipeCard from "./RecipeCard";
import { storyblokEditable } from "@storyblok/react";
import { RecipesProps } from "./../.storyblok/types/286949511373901/storyblok-components";

export default function Recipes({ blok }) {
  return (
    <section className="p-8" {...storyblokEditable(blok)}>
      <div className="container mx-auto w-full">
        <h1 className="font-bold text-2xl mb-8 uppercase tracking-wider">
          {blok.heading}
        </h1>

        <div className="flex items-center justify-between gap-10">
          {blok.card.map((blok: any) => (
            <RecipeCard data={blok} key={blok.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
