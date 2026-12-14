import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { FeaturedArticles } from "@/components/sections/FeaturedArticles";
import { Practice } from "@/components/sections/Practice";
import { VideoHub } from "@/components/sections/VideoHub";
import { Materials } from "@/components/sections/Materials";
import { Club } from "@/components/sections/Club";
import { Newsletter } from "@/components/sections/Newsletter";
import { PeopleMindCTA } from "@/components/sections/PeopleMindCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedArticles />
      <Practice />
      <VideoHub />
      <Materials />
      <Club />
      <Newsletter />
      <PeopleMindCTA />
    </>
  );
}
