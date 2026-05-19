import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Philosophy } from "@/components/sections/Philosophy";
import { Stack } from "@/components/sections/Stack";
import { Legal } from "@/components/sections/Legal";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Philosophy />
        <Stack />
        <Legal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
