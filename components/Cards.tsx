import React from "react";
import { Cards as CardsProps } from "./../.storyblok/types/286949511373901/storyblok-components";

export default function Cards({ blok }: { blok: CardsProps }) {
  return (
    <div>
      <h1>{blok.title}</h1>
      <p>{blok.description}</p>
    </div>
  );
}
