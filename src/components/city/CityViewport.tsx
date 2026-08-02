"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { SemanticProjectList } from "@/components/accessibility/SemanticProjectList";
import { SkipLink } from "@/components/accessibility/SkipLink";
import { AboutDrawer } from "@/components/panels/AboutDrawer";
import { ContactDrawer } from "@/components/panels/ContactDrawer";
import { NewsDrawer } from "@/components/panels/NewsDrawer";
import { ProjectDirectory } from "@/components/panels/ProjectDirectory";
import { ProjectDrawer } from "@/components/panels/ProjectDrawer";
import { ScenePreferencesProvider, useScene } from "@/context/ScenePreferencesContext";
import { useCityAudio } from "@/hooks/useCityAudio";
import type { CityData } from "@/lib/project-data";
import type { NewsBundle } from "@/types/news";
import { CityScene } from "./CityScene";
import { MobileScene } from "./MobileScene";

/**
 * The client root of the experience: preferences, drawers, deep links and the
 * opening sequence. Everything below it is presentation.
 */
export function CityViewport({
  data,
  news,
  basePath = "",
  renderedAt,
}: {
  data: CityData;
  news: NewsBundle;
  basePath?: string;
  renderedAt: string;
}) {
  return (
    <ScenePreferencesProvider>
      <Scene data={data} news={news} basePath={basePath} renderedAt={renderedAt} />
    </ScenePreferencesProvider>
  );
}

function Scene({
  data,
  news,
  basePath,
  renderedAt,
}: {
  data: CityData;
  news: NewsBundle;
  basePath: string;
  renderedAt: string;
}) {
  const { viewport, motion: motionLevel, drawer, openDrawer, closeDrawer } = useScene();
  const audio = useCityAudio();
  const [lit, setLit] = useState(false);

  // Black frame first, wordmark, then the city comes up.
  useEffect(() => {
    const timer = window.setTimeout(() => setLit(true), 620);
    return () => window.clearTimeout(timer);
  }, []);

  // Deep link: /?project=quickreceipt opens straight into that panel. Read from
  // the URL directly so the page can stay statically rendered.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("project");
    if (!id) return;
    if (data.projects.some((project) => project.id === id)) {
      openDrawer({ kind: "project", id });
    }
  }, [data.projects, openDrawer]);

  // Keep the address bar shareable without triggering a navigation.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (drawer.kind === "project") url.searchParams.set("project", drawer.id);
    else url.searchParams.delete("project");
    window.history.replaceState(null, "", url);
  }, [drawer]);

  const activeProject = useMemo(
    () => (drawer.kind === "project" ? data.projects.find((p) => p.id === drawer.id) : undefined),
    [drawer, data.projects],
  );

  const related = useMemo(() => {
    if (!activeProject) return undefined;
    return data.projects.find(
      (p) => p.id !== activeProject.id && p.category === activeProject.category,
    );
  }, [activeProject, data.projects]);

  const drawerOpen = drawer.kind !== "none";

  return (
    <>
      {/* One inert boundary covers every background navigation target while a
          modal has the floor, including the semantic project index. */}
      <div {...(drawerOpen ? { inert: true } : {})}>
        <SkipLink />
        <SemanticProjectList projects={data.projects} />
        <main id="city-experience" tabIndex={-1}>
          <h1 className="sr-only">WPGG Labs — the city of projects</h1>
          <div className="city-viewport">
            <div className="city-stage" data-viewport={viewport} data-motion={motionLevel}>
              {viewport === "mobile" ? (
                <MobileScene data={data} news={news} />
              ) : (
                <CityScene
                  data={data}
                  news={news}
                  audio={audio}
                  basePath={basePath}
                  renderedAt={renderedAt}
                />
              )}
            </div>

            {/* opening sequence */}
            <AnimatePresence>
              {!lit && (
                <motion.div
                  className="absolute inset-0 z-[90] grid place-items-center bg-[color:var(--night-0)]"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                >
                  <p className="neon-text accent-magenta font-[family-name:var(--font-display)] text-4xl tracking-[0.24em]">
                    WPGG LABS
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* panels live outside the stage so they are never clipped or skewed */}
      <ProjectDrawer
        project={activeProject}
        related={related}
        renderedAt={renderedAt}
        onClose={closeDrawer}
        onOpenProject={(id) => openDrawer({ kind: "project", id })}
      />
      <ProjectDirectory
        open={drawer.kind === "directory"}
        projects={data.projects}
        githubLive={data.githubLive}
        syncedAt={data.syncedAt}
        renderedAt={renderedAt}
        onClose={closeDrawer}
        onOpenProject={(id) => openDrawer({ kind: "project", id })}
      />
      <NewsDrawer open={drawer.kind === "news"} news={news} onClose={closeDrawer} />
      <AboutDrawer
        open={drawer.kind === "about"}
        projectCount={data.projects.length}
        onClose={closeDrawer}
        onOpenDirectory={() => openDrawer({ kind: "directory" })}
      />
      <ContactDrawer open={drawer.kind === "contact"} onClose={closeDrawer} />
    </>
  );
}
