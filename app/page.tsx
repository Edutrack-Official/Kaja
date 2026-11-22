import { Hero } from "@/components/sections/hero";
import { Clients } from "@/components/sections/clients";
import { About } from "@/components/sections/about";
import { Process } from "@/components/sections/process";
import { Capabilities } from "@/components/sections/capabilities";
import { Shots } from "@/components/sections/shots";
import { Parts } from "@/components/sections/parts";
import { Plant } from "@/components/sections/plant";
import { Alloys } from "@/components/sections/alloys";
import { Industries } from "@/components/sections/industries";
import { Quality } from "@/components/sections/quality";
import { Quote } from "@/components/sections/quote";

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <About />
      <Process />
      <Capabilities />
      <Shots />
      <Parts />
      <Plant />
      <Alloys />
      <Industries />
      <Quality />
      <Quote />
    </>
  );
}
