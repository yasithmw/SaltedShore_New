import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Flavors from "@/components/Flavors";
import About from "@/components/About";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <div id="top" />
      <Hero />
      <Marquee />
      <Flavors />
      <About />
      <Visit />
      <Footer />
    </>
  );
}
