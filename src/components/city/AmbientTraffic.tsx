"use client";

import { AMBIENT_TRAFFIC, TRAFFIC_LANES } from "@/config/city";
import { useScene } from "@/context/ScenePreferencesContext";
import { Vehicle } from "./TrafficSystem";

/**
 * The traffic that is always there.
 *
 * The scheduled events add the occasional bus or emergency pass, but a street
 * needs cars on it the moment you look at it. These loop forever on CSS
 * animations with *negative* delays, so every vehicle starts part-way through
 * its run and the road is already busy on the first painted frame rather than
 * filling up over the next thirty seconds.
 */
export function AmbientTraffic() {
  const { motion, viewport } = useScene();

  if (motion === "still" || viewport === "mobile") return null;

  // Reduced motion keeps the street populated but halves the number moving.
  const cast = motion === "reduced" ? AMBIENT_TRAFFIC.slice(0, 3) : AMBIENT_TRAFFIC;

  return (
    <div className="fx-traffic layer" style={{ zIndex: "var(--z-traffic-rear)" }} aria-hidden="true">
      {cast.map((entry, i) => (
        <Vehicle
          key={`ambient-${i}`}
          kind={entry.kind}
          lane={entry.lane}
          direction={entry.direction}
          loop
          delayMs={entry.delay}
          durationMs={TRAFFIC_LANES[entry.lane].speed}
        />
      ))}
    </div>
  );
}
