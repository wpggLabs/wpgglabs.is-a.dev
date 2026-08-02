"use client";

import { useMemo } from "react";
import { PLATE_ZONES } from "@/config/plate";
import { usePlateSource } from "@/hooks/usePlateAvailable";
import { useStageMode } from "@/hooks/useStageMode";
import { CityMenu } from "@/components/controls/CityMenu";
import { HotspotHelp } from "@/components/controls/HotspotHelp";
import { SceneControls } from "@/components/controls/SceneControls";
import { ActivityTicker } from "@/components/ticker/ActivityTicker";
import { NewsTicker } from "@/components/ticker/NewsTicker";
import { useScene } from "@/context/ScenePreferencesContext";
import type { CityData } from "@/lib/project-data";
import type { NewsBundle } from "@/types/news";
import type { SceneEventKind } from "@/types/city";
import type { ProjectView } from "@/types/project";
import { AmbientTraffic } from "./AmbientTraffic";
import { AtmosphericCanvas } from "./AtmosphericCanvas";
import { Billboard } from "./Billboard";
import { ForegroundLayer } from "./ForegroundLayer";
import { StreetClutter } from "./StreetClutter";
import { CityEnvironment } from "./CityEnvironment";
import { CityMailbox } from "./CityMailbox";
import { HeroBillboard } from "./HeroBillboard";
import { Newsstand } from "./Newsstand";
import { OverheadSigns } from "./OverheadSigns";
import { PedestrianSystem } from "./PedestrianSystem";
import { PerspectiveWall } from "./PerspectiveWall";
import { PhoneBooth } from "./PhoneBooth";
import { PlateStage } from "./PlateStage";
import { SceneEventSystem } from "./SceneEventSystem";
import { VisitorSilhouette } from "./VisitorSilhouette";

const LEFT_ZONES = ["left-1", "left-2", "left-3", "left-4", "left-5"] as const;
const RIGHT_ZONES = ["right-1", "right-2", "right-3", "right-4", "right-5", "right-6"] as const;
const LEFT_SIGNS = ["sign-1", "sign-2"] as const;
const RIGHT_SIGNS = ["sign-3", "sign-4"] as const;

/** Only some events are worth hearing; the rest stay purely visual. */
const EVENT_SOUND: Partial<Record<SceneEventKind, "horn" | "siren" | "plane" | "steam" | "bus">> = {
  taxi: "horn",
  bus: "bus",
  siren: "siren",
  plane: "plane",
  steam: "steam",
};

export function CityScene({
  data,
  news,
  audio,
  basePath = "",
  renderedAt,
}: {
  data: CityData;
  news: NewsBundle;
  audio: {
    playing: boolean;
    available: boolean;
    needsGesture: boolean;
    level: "low" | "full";
    setVolumeLevel: (level: "low" | "full") => void;
    toggle: () => void;
    trigger: (kind: "horn" | "siren" | "plane" | "steam" | "bus" | "phone") => void;
  };
  basePath?: string;
  renderedAt: string;
}) {
  const { viewport, openDrawer } = useScene();
  const dense = viewport === "desktop";

  // The plate probe is silent by design, which is wrong while verifying a new
  // plate — a mistyped filename would quietly serve the procedural city and
  // read as "the plate rendered badly". `?stage=plate` forces the plate path so
  // a missing asset shows as a missing asset.
  const { mode } = useStageMode();
  const plateSrc = usePlateSource(basePath);
  const plateReady = mode === "plate" || (mode === "auto" && Boolean(plateSrc));

  const byZone = useMemo(() => {
    const map = new Map<string, ProjectView>();
    for (const project of data.projects) map.set(project.billboardZone, project);
    return map;
  }, [data.projects]);

  const featured = useMemo(
    () => data.projects.filter((project) => project.featured),
    [data.projects],
  );

  const openProject = (id: string) => openDrawer({ kind: "project", id });

  // The sign's format comes from the layout config, so this just places them.
  const renderZones = (zones: readonly string[], offset = 0) =>
    zones
      .map((zone) => byZone.get(zone))
      .filter((project): project is ProjectView => Boolean(project))
      .map((project, index) => (
        <Billboard
          key={project.id}
          project={project}
          riseIndex={offset + index}
          renderedAt={renderedAt}
          onOpen={openProject}
        />
      ));

  const plateProjects = useMemo(
    () => data.projects.filter((project) => PLATE_ZONES.includes(project.billboardZone)),
    [data.projects],
  );

  const openHotspot = (id: string) => {
    if (id === "phone-booth") {
      audio.trigger("phone");
      openDrawer({ kind: "about" });
    } else if (id === "mailbox") {
      openDrawer({ kind: "contact" });
    } else {
      openDrawer({ kind: "news" });
    }
  };

  return (
    <>
      {/* ── the stage ─────────────────────────────────────────────
          A cinematic plate when one is installed, otherwise the procedural
          city. Everything below this point — signs, weather, traffic, chrome,
          drawers — is identical either way: the stage is swappable, the
          interaction layer is not. */}
      {plateReady ? (
        // The plate's centre marquee carries the identity, so there is no
        // separate hero sign floating over the photograph.
        <PlateStage
          src={plateSrc ?? null}
          projects={plateProjects}
          featured={featured}
          renderedAt={renderedAt}
          onOpenProject={openProject}
          onOpenHotspot={openHotspot}
        />
      ) : (
        <>
          <CityEnvironment />

          <PerspectiveWall side="left">
            {renderZones(LEFT_ZONES, 0)}
            {dense && renderZones(LEFT_SIGNS, 9)}
          </PerspectiveWall>

          <PerspectiveWall side="right">
            {renderZones(RIGHT_ZONES, 3)}
            {dense && renderZones(RIGHT_SIGNS, 10)}
          </PerspectiveWall>

          <OverheadSigns />

          <HeroBillboard featured={featured} onOpen={openProject} />
        </>
      )}

      {/* Moving parts. The plate already contains its own traffic, crowd,
          street furniture and steam, so the vector versions of those are
          procedural-only — layering cartoon cars over photographed ones reads
          worse than either alone. Weather and the lighting events run on both. */}
      {!plateReady && (
        <>
          <AmbientTraffic />
          <VisitorSilhouette />
          <PedestrianSystem />
          <StreetClutter />
          <ForegroundLayer />
        </>
      )}

      <SceneEventSystem
        includeVehicles={!plateReady}
        onEvent={(kind) => {
          const sound = EVENT_SOUND[kind];
          if (sound) audio.trigger(sound);
        }}
      />
      <AtmosphericCanvas />

      {/* Street furniture. On a plate these objects are already in the
          photograph, and PlateStage lays invisible hotspots over them instead. */}
      {!plateReady && (
        <div className="layer" style={{ zIndex: "var(--z-foreground)" }}>
          <PhoneBooth
            onOpen={() => {
              audio.trigger("phone");
              openDrawer({ kind: "about" });
            }}
          />
          <CityMailbox onOpen={() => openDrawer({ kind: "contact" })} />
          <Newsstand onOpen={() => openDrawer({ kind: "news" })} />
        </div>
      )}

      {/* chrome */}
      <ActivityTicker items={data.activity} />
      <NewsTicker
        news={news.items}
        activity={data.activity}
        renderedAt={renderedAt}
        onOpenNews={() => openDrawer({ kind: "news" })}
      />

      <CityMenu />
      <SceneControls
        soundPlaying={audio.playing}
        soundAvailable={audio.available}
        soundNeedsGesture={audio.needsGesture}
        volumeLevel={audio.level}
        onToggleSound={audio.toggle}
        onSetVolume={audio.setVolumeLevel}
      />
      <HotspotHelp />
    </>
  );
}
