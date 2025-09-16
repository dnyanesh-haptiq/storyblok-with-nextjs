import { Home as HomeProps } from "@/.storyblok/types/286949511373901/storyblok-components";
import {
  SbBlokData,
  storyblokEditable,
  StoryblokServerComponent,
} from "@storyblok/react/rsc";
import React from "react";

const Home = ({ blok }: { blok: HomeProps }) => {
  return (
    <main {...storyblokEditable(blok as SbBlokData)}>
      {blok.blocks &&
        blok.blocks.map((blok) => (
          <StoryblokServerComponent blok={blok} key={blok._uid} />
        ))}
    </main>
  );
};

export default Home;
