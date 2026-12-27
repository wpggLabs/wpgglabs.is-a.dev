import { BroadcastExperience } from "@/components/broadcast/BroadcastExperience";
import { PUBLIC_LINKS } from "@/config/site";
import { AppLink } from "@/context/DeploymentContext";

export default function HomePage() {
  return (
    <>
      <BroadcastExperience />
      <noscript>
        <main className="bc-noscript">
          <h1>wpggLabs</h1>
          <p>Somewhere on the internet. Enable JavaScript for the scrolling broadcast sequence.</p>
          <ul>
            {PUBLIC_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <AppLink href="/privacy">Privacy policies</AppLink>
            </li>
          </ul>
          <p>Be curious. Stay human. Made on Earth. Hosted somewhere.</p>
        </main>
      </noscript>
    </>
  );
}
