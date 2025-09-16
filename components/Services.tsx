import React from "react";
import ServiceCard from "./ServiceCard";
import { storyblokEditable } from "@storyblok/react";

export default function Services({ blok }) {
  return (
    <section className="bg-neutral-50 p-8" {...storyblokEditable(blok)}>
      <div className="container mx-auto w-full">
        <h1 className="font-bold text-2xl mb-8 uppercase tracking-wider">
          {blok.heading}
        </h1>

        <pre>{JSON.stringify(blok, null, 4)}</pre>

        <div className="flex items-center justify-between gap-10">
          {blok &&
            blok.card.map((blok: any) => (
              <ServiceCard data={blok} key={blok.name} />
            ))}
        </div>
      </div>
    </section>
  );
}
