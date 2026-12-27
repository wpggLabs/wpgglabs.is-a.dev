import { AppLink } from "@/context/DeploymentContext";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] items-center justify-center px-6 py-16">
      <div className="bc-bumper">
        <p className="bc-error-tag">Error 404</p>
        <h1 className="bc-quote-text">Signal not found.</h1>
        <p className="bc-bumper-sub">This frequency appears to be empty.</p>
        <AppLink href="/" className="bc-retry-btn">
          Return to wpggLabs
        </AppLink>
      </div>
    </main>
  );
}
