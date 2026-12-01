import { useState } from "react";

const STORAGE_KEY = "sternwarte-planer:nachtmodus";

/** Gespeicherten Zustand lesen; ohne Zugriff auf localStorage (z. B. privater Modus) bleibt er aus */
function readNightMode(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export interface NightMode {
  /** Rotlicht-Darstellung ist eingeschaltet */
  on: boolean;
  toggle: () => void;
}

/**
 * Nachtmodus: taucht die ganze Oberfläche in Rot,
 * damit die Augen am Teleskop dunkeladaptiert bleiben. Die Wahl bleibt im Browser gespeichert.
 */
export function useNightMode(): NightMode {
  const [on, setOn] = useState(readNightMode);

  return {
    on,
    toggle: () => {
      const next = !on;
      setOn(next);
      try {
        localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Speichern nicht möglich – gilt dann nur bis zum Neuladen
      }
    },
  };
}
