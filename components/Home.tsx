import {
  storyblokEditable,
  StoryblokServerComponent,
} from "@storyblok/react/rsc";
import React from "react";

const Home = (props) => {
  return (
    <main {...storyblokEditable(props.blok)}>
      {props.blok.blocks.map((blok: any) => (
        <StoryblokServerComponent blok={blok} key={blok._uid} />
      ))}
    </main>
  );
};

export default Home;
