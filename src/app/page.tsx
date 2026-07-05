import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Builds } from "@/components/sections/Builds";
import { Languages } from "@/components/sections/Languages";
import { Stack } from "@/components/sections/Stack";
import { Contributions } from "@/components/sections/Contributions";
import { getSnapshot } from "@/lib/github";

// Refresh the GitHub-sourced content hourly at the edge.
export const revalidate = 3600;

export default async function Home() {
  const snapshot = await getSnapshot();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Builds builds={snapshot.builds} />
        <Languages langs={snapshot.langs} stats={snapshot.stats} />
        <Stack />
        <Contributions />
      </main>
      <Footer live={snapshot.live} />
    </>
  );
}
