"use client";

import { useEffect } from "react";
import { unlockKeyAudio } from "@/lib/keyClicks";

export default function KeyClickAudio() {
  useEffect(() => {
    const unlock = () => unlockKeyAudio();
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  return null;
}
