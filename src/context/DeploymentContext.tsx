"use client";

import NextLink from "next/link";
import {
  createContext,
  useContext,
  useMemo,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

interface DeploymentValue {
  basePath: string;
  staticExport: boolean;
}

const DeploymentContext = createContext<DeploymentValue>({ basePath: "", staticExport: false });

export function buildStaticHref(href: string, basePath: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;

  const suffixIndex = href.search(/[?#]/);
  const path = suffixIndex === -1 ? href : href.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : href.slice(suffixIndex);
  const base = basePath ? `/${basePath.replace(/^\/+|\/+$/g, "")}` : "";
  const alreadyPrefixed = base && (path === base || path.startsWith(`${base}/`));
  let resolved = alreadyPrefixed ? path : `${base}${path}`;

  // Static exports use trailingSlash so every route maps to a directory index.
  // Preserve root and file-like paths, and never place a slash after ? or #.
  const lastSegment = resolved.split("/").at(-1) ?? "";
  if (resolved !== "/" && !resolved.endsWith("/") && !lastSegment.includes(".")) {
    resolved += "/";
  }

  return resolved + suffix;
}

export function DeploymentProvider({
  basePath,
  staticExport,
  children,
}: {
  basePath: string;
  staticExport: boolean;
  children: ReactNode;
}) {
  const value = useMemo(
    () => ({ basePath: basePath.replace(/\/$/, ""), staticExport }),
    [basePath, staticExport],
  );
  return <DeploymentContext.Provider value={value}>{children}</DeploymentContext.Provider>;
}

type AppLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

/**
 * Internal navigation that supports both build targets. Static exports have no
 * RSC rewrite layer, so they use native anchor navigation; server builds keep
 * standard Next.js client navigation.
 */
export function AppLink({ href, children, ...props }: AppLinkProps) {
  const deployment = useContext(DeploymentContext);

  if (!href.startsWith("/") || href.startsWith("//")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  if (deployment.staticExport) {
    return (
      <a href={buildStaticHref(href, deployment.basePath)} {...props}>
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} {...props}>
      {children}
    </NextLink>
  );
}
