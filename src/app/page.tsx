import { CityViewport } from "@/components/city/CityViewport";
import { getNews } from "@/lib/news";
import { getCityData } from "@/lib/project-data";

// Project data is eligible for hourly refresh. News has a nested 15-minute
// cache window, so Next correctly reports the page's effective revalidation as
// 15 minutes — the lowest cache lifetime in the route tree.
export const revalidate = 3600;

export default async function HomePage() {
  const [data, news] = await Promise.all([getCityData(), getNews()]);

  // Read on the server, where env vars are always available, and handed to the
  // client tree — the plate URL is a raw string Next does not rewrite.
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  // Serialized into the client tree so relative dates have one deterministic
  // reference on both sides of hydration, including long-lived static builds.
  const renderedAt = new Date().toISOString();

  return <CityViewport data={data} news={news} basePath={basePath} renderedAt={renderedAt} />;
}
