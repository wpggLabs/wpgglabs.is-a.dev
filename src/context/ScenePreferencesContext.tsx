"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { usePageVisibility } from "@/hooks/usePageVisibility";
import { usePersistentPreference } from "@/hooks/usePersistentPreference";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { useViewportClass } from "@/hooks/useViewportClass";
import type { MotionLevel, ViewportClass } from "@/types/city";

export type DrawerState =
  | { kind: "none" }
  | { kind: "project"; id: string }
  | { kind: "directory" }
  | { kind: "news" }
  | { kind: "about" }
  | { kind: "contact" };

type DrawerAction =
  | { type: "open"; drawer: Exclude<DrawerState, { kind: "none" }> }
  | { type: "close" };

function drawerReducer(state: DrawerState, action: DrawerAction): DrawerState {
  switch (action.type) {
    case "open":
      return action.drawer;
    case "close":
      return { kind: "none" };
    default:
      return state;
  }
}

const MOTION_LEVELS: MotionLevel[] = ["full", "reduced", "still"];
const isMotionLevel = (value: unknown): value is MotionLevel =>
  typeof value === "string" && (MOTION_LEVELS as string[]).includes(value);
const isBoolean = (value: unknown): value is boolean => typeof value === "boolean";

interface SceneContextValue {
  motion: MotionLevel;
  setMotion: (level: MotionLevel) => void;
  /** OS preference, before any local override. */
  systemReducedMotion: boolean;

  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;

  viewport: ViewportClass;
  /** false while the tab is in the background. */
  visible: boolean;

  drawer: DrawerState;
  openDrawer: (drawer: Exclude<DrawerState, { kind: "none" }>) => void;
  closeDrawer: () => void;

  helpVisible: boolean;
  toggleHelp: () => void;

  /** True when ambient motion should be running right now. */
  ambientActive: boolean;
}

const SceneContext = createContext<SceneContextValue | null>(null);

export function ScenePreferencesProvider({ children }: { children: ReactNode }) {
  const systemReducedMotion = useReducedMotionPreference();
  const viewport = useViewportClass();
  const visible = usePageVisibility();

  const [storedMotion, setMotion, motionChosen] = usePersistentPreference<MotionLevel>(
    "wpgg-city-motion",
    "full",
    isMotionLevel,
  );
  const [soundEnabled, setSoundEnabled] = usePersistentPreference<boolean>(
    "wpgg-city-sound",
    false,
    isBoolean,
  );

  const [drawer, dispatch] = useReducer(drawerReducer, { kind: "none" } as DrawerState);
  const [helpVisible, setHelpVisible] = useState(false);

  // The OS preference seeds the control; an explicit choice always wins.
  const motion: MotionLevel = motionChosen
    ? storedMotion
    : systemReducedMotion
      ? "reduced"
      : "full";

  const openDrawer = useCallback((next: Exclude<DrawerState, { kind: "none" }>) => {
    dispatch({ type: "open", drawer: next });
    setHelpVisible(false);
  }, []);

  const closeDrawer = useCallback(() => dispatch({ type: "close" }), []);
  const toggleHelp = useCallback(() => setHelpVisible((v) => !v), []);

  // Ambient motion stands down when the tab is hidden, when a drawer has the
  // visitor's attention, and whenever motion is dialled back.
  const ambientActive =
    visible && motion === "full" && drawer.kind === "none" && viewport !== "mobile";

  const value = useMemo<SceneContextValue>(
    () => ({
      motion,
      setMotion,
      systemReducedMotion,
      soundEnabled,
      setSoundEnabled,
      viewport,
      visible,
      drawer,
      openDrawer,
      closeDrawer,
      helpVisible,
      toggleHelp,
      ambientActive,
    }),
    [
      motion,
      setMotion,
      systemReducedMotion,
      soundEnabled,
      setSoundEnabled,
      viewport,
      visible,
      drawer,
      openDrawer,
      closeDrawer,
      helpVisible,
      toggleHelp,
      ambientActive,
    ],
  );

  return <SceneContext.Provider value={value}>{children}</SceneContext.Provider>;
}

export function useScene(): SceneContextValue {
  const context = useContext(SceneContext);
  if (!context) throw new Error("useScene must be used inside ScenePreferencesProvider");
  return context;
}
