import { useState } from 'react';
import { STERNWARTE, type Location } from '../data/location';

export interface ObserverLocation {
  /** Ort, für den alles berechnet wird (letzte gültige Eingabe) */
  location: Location;
  /** Eingabefelder für Breite und Länge als Text, damit auch Zwischenstände wie "-" oder "51," möglich sind */
  latInput: string;
  lonInput: string;
  setLatInput: (value: string) => void;
  setLonInput: (value: string) => void;
  /** Die Eingabe in den Feldern ist ein gültiger Ort */
  inputValid: boolean;
  /** Standort über den Browser bestimmen */
  locate: () => void;
  /** Standortabfrage läuft gerade */
  locating: boolean;
  /** Fehlermeldung der letzten Standortabfrage */
  geoError: string | null;
}

/** Verständliche Meldungen zu den Fehlercodes der Geolocation-API */
function geoErrorMessage(err: GeolocationPositionError): string {
  switch (err.code) {
    case err.PERMISSION_DENIED:
      return 'Standortfreigabe wurde abgelehnt';
    case err.POSITION_UNAVAILABLE:
      return 'Standort konnte nicht bestimmt werden';
    case err.TIMEOUT:
      return 'Standortabfrage hat zu lange gedauert';
    default:
      return err.message;
  }
}

/** Text → Zahl; deutsches Komma wird akzeptiert, leer oder ungültig ergibt null */
function parseCoordinate(text: string, limit: number): number | null {
  const value = Number(text.trim().replace(',', '.'));
  if (text.trim() === '' || Number.isNaN(value) || Math.abs(value) > limit) return null;
  return value;
}

/** Zahl → Text für das Eingabefeld, auf 4 Nachkommastellen (≈ 10 m) */
const toInput = (value: number) => String(Number(value.toFixed(4)));

/**
 * Beobachtungsort: Breite und Länge werden eingetippt oder per GPS bestimmt.
 * Solange die Eingabe ungültig ist, bleibt der letzte gültige Ort aktiv.
 */
export function useObserverLocation(): ObserverLocation {
  const [location, setLocation] = useState<Location>(STERNWARTE);
  const [latInput, setLatText] = useState(toInput(STERNWARTE.latitude));
  const [lonInput, setLonText] = useState(toInput(STERNWARTE.longitude));
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  // Neuen Ort übernehmen, sobald beide Felder gültig sind
  function applyInput(latText: string, lonText: string) {
    const latitude = parseCoordinate(latText, 90);
    const longitude = parseCoordinate(lonText, 180);
    if (latitude !== null && longitude !== null) setLocation({ latitude, longitude, elevation: 0 });
  }

  return {
    location,
    latInput,
    lonInput,
    setLatInput: (value) => {
      setLatText(value);
      applyInput(value, lonInput);
    },
    setLonInput: (value) => {
      setLonText(value);
      applyInput(latInput, value);
    },
    inputValid: parseCoordinate(latInput, 90) !== null && parseCoordinate(lonInput, 180) !== null,
    locate: () => {
      if (!navigator.geolocation) {
        setGeoError('Standortbestimmung wird vom Browser nicht unterstützt');
        return;
      }
      setLocating(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude, altitude } = pos.coords;
          setLocation({ latitude, longitude, elevation: altitude ?? 0 });
          setLatText(toInput(latitude));
          setLonText(toInput(longitude));
          setGeoError(null);
          setLocating(false);
        },
        (err) => {
          setGeoError(geoErrorMessage(err));
          setLocating(false);
        },
        { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 },
      );
    },
    locating,
    geoError,
  };
}
