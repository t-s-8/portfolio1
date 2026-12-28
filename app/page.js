import Hero from "@/components/hero/Hero";
import Work from "@/components/projects/Work";
import Stack from "@/components/stack/Stack";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main className="flex-grow">
        <Hero />
        <Work />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
