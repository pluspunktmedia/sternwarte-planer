import Card from '../components/Card';
import Icon from '../components/Icons';
import type { NightMode } from '../lib/useNightMode';
import type { ObserverLocation } from '../lib/useObserverLocation';

interface EinstellungenPageProps {
  observer: ObserverLocation;
  nightMode: NightMode;
}

/** Seite „Einstellungen“: Standort eingeben oder per GPS bestimmen, Darstellung wählen */
export default function EinstellungenPage({ observer, nightMode }: EinstellungenPageProps) {
  return (
    <div className="settings">
      <Card id="standort-titel" title="Standort" icon="pin">
        <div className="card__body">
          <p className="settings__hint">Gilt für Himmelskarte und alle Tabellen.</p>

          <form className="location-fields" onSubmit={(e) => e.preventDefault()}>
            <label className="field">
              <span>Breite (°N)</span>
              <input
                className="field__input"
                type="text"
                inputMode="decimal"
                value={observer.latInput}
                onChange={(e) => observer.setLatInput(e.target.value)}
              />
            </label>
            <label className="field">
              <span>Länge (°O)</span>
              <input
                className="field__input"
                type="text"
                inputMode="decimal"
                value={observer.lonInput}
                onChange={(e) => observer.setLonInput(e.target.value)}
              />
            </label>
            <button type="button" className="btn" onClick={observer.locate} disabled={observer.locating}>
              <Icon name="crosshair" size={18} />
              {observer.locating ? 'Standort wird bestimmt …' : 'Mein Standort'}
            </button>
          </form>

          {observer.geoError && (
            <p className="settings__error" role="alert">
              {observer.geoError}
            </p>
          )}
          {!observer.inputValid && (
            <p className="settings__error" role="alert">
              Breite muss zwischen −90 und 90, Länge zwischen −180 und 180 liegen. Bis dahin gilt der zuletzt gültige
              Standort.
            </p>
          )}
        </div>
      </Card>

      <Card id="darstellung-titel" title="Darstellung" icon="gear">
        <div className="card__body">
          <label className="checkbox">
            <input type="checkbox" checked={nightMode.on} onChange={nightMode.toggle} />
            Nachtmodus (Rotlicht, schont die Dunkeladaption der Augen)
          </label>
        </div>
      </Card>
    </div>
  );
}
