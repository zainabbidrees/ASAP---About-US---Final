import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import BrandsWeCarry from "./components/BrandsWeCarry";
import OurStory from "./components/OurStory";
import StoryVideo from "./components/StoryVideo";
import Milestones from "./components/Milestones";
import Mission from "./components/Mission";
import Values from "./components/Values";
import WhatWeDo from "./components/WhatWeDo";
import ByTheNumbers from "./components/ByTheNumbers";
import WhoWeServe from "./components/WhoWeServe";
import Leadership from "./components/Leadership";
import Certifications from "./components/Certifications";
import PartnerWithAsap from "./components/PartnerWithAsap";
import SiteFooter from "./components/SiteFooter";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <BrandsWeCarry />
        <OurStory />
        <StoryVideo />
        <Milestones />
        <Mission />
        <Values />
        <WhatWeDo />
        <ByTheNumbers />
        <WhoWeServe />
        <Leadership />
        <Certifications />
        <PartnerWithAsap />
      </main>
      <SiteFooter />
    </>
  );
}
