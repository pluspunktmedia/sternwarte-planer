/** Beobachtungsort auf der Erde */
export interface Location {
  /** Geografische Breite in Grad (Nord positiv) */
  latitude: number;
  /** Geografische Länge in Grad (Ost positiv) */
  longitude: number;
  /** Höhe über dem Meeresspiegel in Metern */
  elevation: number;
}

/** Standort der Sternwarte (Werte aus der Designvorlage), Startwert der Standortauswahl */
export const STERNWARTE: Location = {
  latitude: 51,
  longitude: 10,
  elevation: 0,
};
