"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useScene } from "@/context/ScenePreferencesContext";
import { CityAudio } from "@/lib/audio";

type EffectKind = Parameters<CityAudio["trigger"]>[0];

/**
 * Wires the synthesised ambience to the scene.
 *
 * Sound starts muted and is only ever created inside the click that enables it,
 * which is both the autoplay contract and the polite one. A stored preference
 * is honoured but never assumed to still be permitted — the context is only
 * resumed after a fresh gesture, and a refusal is surfaced rather than hidden.
 */
export function useCityAudio() {
  const { soundEnabled, setSoundEnabled, visible } = useScene();
  const audioRef = useRef<CityAudio | null>(null);
  const [available, setAvailable] = useState(true);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [level, setLevel] = useState<"low" | "full">("full");

  // A stored "on" can't auto-start; ask for one click instead of failing quietly.
  useEffect(() => {
    if (soundEnabled && !audioRef.current) setNeedsGesture(true);
  }, [soundEnabled]);

  const enable = useCallback(async () => {
    if (!audioRef.current) audioRef.current = new CityAudio();

    const started = await audioRef.current.start();
    if (!started) {
      setAvailable(false);
      setSoundEnabled(false);
      setNeedsGesture(false);
      return false;
    }

    audioRef.current.setVolume(level === "low" ? 0.32 : 0.75);
    setNeedsGesture(false);
    setSoundEnabled(true);
    return true;
  }, [setSoundEnabled, level]);

  const setVolumeLevel = useCallback((next: "low" | "full") => {
    setLevel(next);
    audioRef.current?.setVolume(next === "low" ? 0.32 : 0.75);
  }, []);

  const disable = useCallback(async () => {
    setSoundEnabled(false);
    setNeedsGesture(false);
    await audioRef.current?.pause();
  }, [setSoundEnabled]);

  const toggle = useCallback(() => {
    if (soundEnabled && !needsGesture) return disable();
    return enable();
  }, [soundEnabled, needsGesture, disable, enable]);

  // Stand down while the tab is in the background.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !soundEnabled || needsGesture) return;
    if (visible) void audio.resume();
    else void audio.pause();
  }, [visible, soundEnabled, needsGesture]);

  useEffect(() => {
    return () => {
      audioRef.current?.destroy();
      audioRef.current = null;
    };
  }, []);

  const trigger = useCallback(
    (kind: EffectKind) => {
      if (!soundEnabled || needsGesture) return;
      audioRef.current?.trigger(kind);
    },
    [soundEnabled, needsGesture],
  );

  return {
    /** True when ambience is actually audible right now. */
    playing: soundEnabled && !needsGesture && available,
    available,
    needsGesture,
    level,
    setVolumeLevel,
    toggle,
    trigger,
  };
}
