import { apiPlugin, storyblokInit } from "@storyblok/react";
import Home from "./components/Home";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ServiceCard from "./components/ServiceCard";
import Recipes from "./components/Recipes";
import Cards from "./components/Cards";
import About from "./components/About";
import Articles from "./components/Articles";

// const customFetcher = async (
//   input: string,
//   options?: RequestInit
// ): Promise<Response> => {
//   return fetch(input, {
//     cache: "force-cache",
//   });
// };

export const storyblokAPI = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
  components: {
    home: Home,
    hero: Hero,
    services: Services,
    recipes: Recipes,
    card: ServiceCard,
    cards: Cards,
    about: About,
    articles: Articles,
  },
  enableFallbackComponent: true,
  use: [apiPlugin],

  apiOptions: {
    // fetch: customFetcher,
    timeout: 3600,
  },
});
