"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EVENT_CADENCE, FIRST_MAJOR_EVENT_DELAY_MS, TRAFFIC_LANES } from "@/config/city";
import { useScene } from "@/context/ScenePreferencesContext";
import type { SceneEvent, SceneEventKind } from "@/types/city";
import { Vehicle, type VehicleKind } from "./TrafficSystem";

/**
 * The city's sense of timing.
 *
 * Every moving thing that isn't permanent is scheduled here, under four rules:
 * only one major event (plane, helicopter, siren) runs at a time; the first one
 * waits until the visitor has had time to look around; the same event never
 * fires twice in a row; and the queue is capped so a backgrounded tab can't
 * accumulate work. Timers are torn down whenever ambient motion stops, so
 * nothing keeps ticking behind a hidden tab or an open drawer.
 */

const MAX_ACTIVE = 6;
const VEHICLE_KINDS: SceneEventKind[] = ["taxi", "van", "bus"];

const EVENT_DURATION: Record<SceneEventKind, number> = {
  taxi: 0, // taken from the lane
  van: 0,
  bus: 0,
  plane: 15000,
  helicopter: 13000,
  siren: 9000,
  steam: 6500,
  marquee: 4200,
};

const VEHICLE_ART: Record<string, VehicleKind[]> = {
  taxi: ["taxi", "car", "taxi"],
  van: ["van", "car"],
  bus: ["bus"],
};

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export function SceneEventSystem({
  includeVehicles = true,
  onEvent,
}: {
  includeVehicles?: boolean;
  onEvent?: (kind: SceneEventKind) => void;
}) {
  const { ambientActive } = useScene();
  const [events, setEvents] = useState<SceneEvent[]>([]);

  const timers = useRef(new Set<number>());
  const nextId = useRef(1);
  const lastKind = useRef<SceneEventKind | null>(null);
  const majorActive = useRef(false);
  const startedAt = useRef(0);
  const onEventRef = useRef(onEvent);

  useEffect(() => {
    onEventRef.current = onEvent;
  }, [onEvent]);

  const track = useCallback((id: number) => {
    timers.current.add(id);
    return id;
  }, []);

  const fire = useCallback(
    (kind: SceneEventKind) => {
      if (!includeVehicles && VEHICLE_KINDS.includes(kind)) return;
      const cadence = EVENT_CADENCE[kind];

      // Majors are rationed: never overlapping, never immediately, never twice.
      if (cadence.major) {
        const tooSoon = performance.now() - startedAt.current < FIRST_MAJOR_EVENT_DELAY_MS;
        if (majorActive.current || tooSoon || lastKind.current === kind) return;
        majorActive.current = true;
      }

      lastKind.current = kind;

      const isVehicle = VEHICLE_KINDS.includes(kind);
      const lane = isVehicle
        ? Math.floor(Math.random() * TRAFFIC_LANES.length)
        : 0;
      const duration = isVehicle ? TRAFFIC_LANES[lane].speed + 400 : EVENT_DURATION[kind];

      const event: SceneEvent = {
        id: nextId.current++,
        kind,
        duration,
        lane,
        direction: Math.random() > 0.5 ? 1 : -1,
      };

      setEvents((current) =>
        current.length >= MAX_ACTIVE ? current : [...current, event],
      );
      onEventRef.current?.(kind);

      const removalTimer = window.setTimeout(() => {
        timers.current.delete(removalTimer);
        setEvents((current) => current.filter((e) => e.id !== event.id));
        if (cadence.major) majorActive.current = false;
      }, duration);
      track(removalTimer);
    },
    [includeVehicles, track],
  );

  useEffect(() => {
    if (!ambientActive) return;

    startedAt.current = performance.now();
    const localTimers = timers.current;

    const schedule = (kind: SceneEventKind) => {
      const { min, max } = EVENT_CADENCE[kind];
      const id = window.setTimeout(() => {
        localTimers.delete(id);
        fire(kind);
        schedule(kind);
      }, randomBetween(min, max));
      localTimers.add(id);
    };

    const kinds = (Object.keys(EVENT_CADENCE) as SceneEventKind[]).filter(
      (kind) => includeVehicles || !VEHICLE_KINDS.includes(kind),
    );
    for (const kind of kinds) schedule(kind);

    // Standing down — every pending timer goes, and the stage empties.
    return () => {
      for (const id of localTimers) window.clearTimeout(id);
      localTimers.clear();
      majorActive.current = false;
      setEvents([]);
    };
  }, [ambientActive, fire, includeVehicles]);

  if (!ambientActive) return null;

  return (
    <div className="fx-event layer" style={{ zIndex: "var(--z-traffic-front)" }} aria-hidden="true">
      {events.map((event) => {
        if (VEHICLE_KINDS.includes(event.kind)) {
          const art = VEHICLE_ART[event.kind];
          return (
            <Vehicle
              key={event.id}
              kind={art[event.id % art.length]}
              lane={event.lane}
              direction={event.direction}
            />
          );
        }

        if (event.kind === "plane") return <PlaneLight key={event.id} duration={event.duration} />;
        if (event.kind === "helicopter")
          return <HelicopterLight key={event.id} duration={event.duration} />;
        if (event.kind === "siren") return <SirenWash key={event.id} duration={event.duration} />;
        if (event.kind === "steam")
          return <SteamPlume key={event.id} duration={event.duration} lane={event.id} />;
        return null;
      })}
    </div>
  );
}

/* ── individual events ─────────────────────────────────────────── */

function PlaneLight({ duration }: { duration: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0"
      style={{ top: "9%", animation: `plane-cross ${duration}ms linear forwards` }}
    >
      <div className="relative" style={{ width: "3.2%" }}>
        <div
          className="absolute rounded-full"
          style={{
            width: "22%",
            aspectRatio: "1",
            background: "#fff",
            boxShadow: "0 0 8px #fff, 0 0 20px rgba(180,220,255,0.8)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            left: "78%",
            width: "16%",
            aspectRatio: "1",
            background: "#ff4a4a",
            boxShadow: "0 0 7px #ff4a4a",
            opacity: 0.9,
          }}
        />
        <div
          className="absolute"
          style={{
            top: "-40%",
            left: "-260%",
            width: "260%",
            height: "180%",
            background: "linear-gradient(90deg, transparent, rgba(200,225,255,0.16))",
            filter: "blur(3px)",
          }}
        />
      </div>
    </div>
  );
}

function HelicopterLight({ duration }: { duration: number }) {
  return (
    <div
      className="pointer-events-none absolute"
      style={{
        top: "13%",
        right: "8%",
        width: "26%",
        height: "34%",
        animation: `fog-drift ${duration}ms ease-in-out forwards`,
      }}
    >
      {/* a searchlight cone sweeping the far buildings */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "conic-gradient(from 200deg at 90% 0%, transparent 0deg, rgba(215,235,255,0.14) 12deg, transparent 26deg)",
          filter: "blur(5px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          right: "8%",
          top: 0,
          width: 5,
          height: 5,
          background: "#ff4a4a",
          boxShadow: "0 0 8px #ff4a4a",
        }}
      />
    </div>
  );
}

function SirenWash({ duration }: { duration: number }) {
  return (
    <>
      {/* red/blue light bouncing off the buildings — ambience, not an incident */}
      <div
        className="pointer-events-none absolute inset-0 mix-blend-screen"
        style={{ animation: `siren-wash ${duration}ms linear forwards` }}
      />
      <div
        className="pointer-events-none absolute inset-x-0"
        style={{
          bottom: "0%",
          height: "34%",
          background:
            "radial-gradient(60% 100% at 50% 100%, rgba(255,60,60,0.22), transparent 70%)",
          animation: `siren-wash ${duration}ms linear forwards`,
          filter: "blur(8px)",
        }}
      />
    </>
  );
}

function SteamPlume({ duration, lane }: { duration: number; lane: number }) {
  const positions = [34, 58, 44, 66, 28];
  const left = positions[lane % positions.length];

  return (
    <div
      className="pointer-events-none absolute"
      style={{
        left: `${left}%`,
        bottom: "24%",
        width: "9%",
        height: "26%",
        animation: `steam-rise ${duration}ms ease-out forwards`,
      }}
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(215,230,255,0.34), rgba(190,210,255,0.10) 62%, transparent 78%)",
          filter: "blur(6px)",
        }}
      />
    </div>
  );
}
