import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StoryScroll from "@/components/StoryScroll";
import Tracklist from "@/components/Tracklist";
import DJSection from "@/components/DJSection";
import Pillars from "@/components/Pillars";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <StoryScroll />
        <Tracklist />
        <DJSection />
        <Pillars />
        <Contact />
      </main>
    </>
  );
}
