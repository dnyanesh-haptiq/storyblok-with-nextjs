import { Hero as HeroProps } from "@/.storyblok/types/286949511373901/storyblok-components";
import { SbBlokData, storyblokEditable } from "@storyblok/react";
import React from "react";

export default function Hero({ blok }: { blok: HeroProps }) {
  return (
    <section
      className="p-8"
      style={{
        background: `url(${blok.background_image?.filename})`,
        backgroundSize: "100%",
        objectFit: "contain",
        width: "100%",
        height: "480px",
      }}
      {...storyblokEditable(blok as SbBlokData)}
    >
      <div className="container mx-auto w-full mt-28">
        <h1 className="font-bold text-7xl mb-4 uppercase tracking-widest text-shadow-2xs">
          <span className="text-red-900">
            {`${blok.heading?.split(" ")[0]} ${blok.heading?.split(" ")[1]}`}
          </span>
          <br />
          <span className="text-orange-500">{blok.heading?.split(" ")[2]}</span>
        </h1>
        <p className="text-lg line-clamp-2 text-gray-900">{blok.content}</p>
      </div>
    </section>
  );
}
