import React from "react";
import ServiceCard from "./ServiceCard";
import { SbBlokData, storyblokEditable } from "@storyblok/react";
import { Services as ServicesProps } from "@/.storyblok/types/286949511373901/storyblok-components";

export default function Services({ blok }: { blok: ServicesProps }) {
  return (
    <section
      className="bg-neutral-50 p-8"
      {...storyblokEditable(blok as SbBlokData)}
    >
      <div className="container mx-auto w-full">
        <h1 className="font-bold text-2xl mb-8 uppercase tracking-wider">
          {blok.heading}
        </h1>

        {/* <pre>{JSON.stringify(blok, null, 4)}</pre> */}

        <div className="flex items-center justify-between gap-10">
          {blok &&
            blok.card?.map((blok, idx) => (
              <ServiceCard data={blok} key={idx} />
            ))}
        </div>
      </div>
    </section>
  );
}
