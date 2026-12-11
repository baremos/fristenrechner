import {
  calculateSchedule,
  defaultFristen,
  dringlichkeitGetrennt,
  dringlichkeitsArt,
  dringlichkeitsArtAngebot,
  FORMULAR_FELDER,
  formularAngaben,
  geltendeVorschlagsfelder,
  istDateiZahl,
  istGueltigesISODate,
  ladeVorschlagsfelder,
  startterminLabel,
  startterminZusatz,
  vorschlagswerte,
  wartefristGeplant,
  zugangsVerlaengerung,
  parseProjektDatei,
  VERGABEORDNUNGEN,
  verfahrenFuer,
  type BindefristArt,
  type Bundesland,
  type Meilenstein,
  type PhasenBlock,
  type ProjektDatei,
  type ScheduleInput,
  type ScheduleResult,
  type Verfahrensart,
  type Vergabeordnung,
} from '@baremos/fristenrechner-kern';

import { projektJson, UngueltigeProjekteingabe, EXPORT_UNGUELTIG } from './projekt-datei';
import { regelstandText } from './fristenrechner-export-data';
import { leerenUndAnhaengen } from './dom';
import { PlattformFehler, pruefeMenueOption, pruefeProjektGroesse, MAX_PROJEKT_BYTES, type AusgabeFormat, type AusgabeWeg, type DateiAktion, type DateiAktionsZustand, type RechnerAktionen, type RechnerInstanz, type RechnerOptionen } from './plattform';
import { speicherWarteschlange } from './speicher-warteschlange';
import { erzeugeMenue } from './fristenrechner-menue';
import { ausgabeBeschriftung, runDateiAusgabe } from './fristenrechner-export-action';
export * from './plattform';
export { erzeugeWebPlattform, erzeugeWebSpeicher, webZeit, WEB_SPEICHERSCHLUESSEL } from './web-plattform';
export { webTexte, webExportInhalt } from './web-vorgaben';
export { projektAlsDatei, safeFilename } from './projekt-datei';

const KERN_1_9_VERSION = '1.9.0';
const NICHT_GESPEICHERT = 'Nicht gespeichert: Bitte fehlende oder ungültige Eingaben korrigieren.';
const ABHAENGIGE_FELDER = ['teilnahmefristKT', 'angebotsfristKT', 'wartefristKT'] as const;
const OPTIONSFELDER = ['elektronischeAbgabe', 'elektronischeBekanntmachung', 'besondereZugangsbedingungen',
  'ortsbegehung', 'dringlichkeit', 'dringlichkeitTeilnahme', 'versandBieterinformation'] as const;

const RUNDEN = {
  optimiertesAngebotKT: ['weitere', ' Gibt es nur diese weitere Runde, heißt sie im Ergebnis „finale Angebote“.'],
  finalesAngebotKT: ['finale', ''],
} as const;

/** Hilfetext der Felder für weitere Angebotsrunden; er nennt, was ein leeres Feld im gewählten Verfahren bewirkt. */
function rundenHinweis(name: keyof typeof RUNDEN, leerRechnetMitStandard: boolean): string {
  const [runde, zusatz] = RUNDEN[name];
  return leerRechnetMitStandard
    ? `Standard: 10 — 0 eintragen, wenn keine ${runde} Angebotsrunde geplant ist; ein leeres Feld rechnet mit dem Standard.${zusatz}`
    : `Standard: 10 — 0 eintragen oder leer lassen, wenn keine ${runde} Angebotsrunde geplant ist.${zusatz}`;
}

/**
 * Weitere Angebotsrunden, wie der Rechenkern sie plant: Ein leeres Feld gilt
 * mit der Vorgabe des Verfahrens, 0 wählt die Runde ab, jeder andere Wert plant
 * sie. Davon hängt ab, welche Bearbeitungszeiten sichtbar sind, an den Kern
 * gehen und gespeichert werden.
 */
function geplanteRunden(
  form: HTMLFormElement,
  ordnung: Vergabeordnung,
  verfahren: Verfahrensart,
  optionen: ScheduleInput['optionen'],
): { optimiert: boolean; final: boolean } {
  const verhandlung = verfahren === 'verhandlung_ohne_tnw' || verfahren === 'verhandlung_mit_tnw';
  const vorgaben = defaultFristen(ordnung, verfahren, optionen);
  const geplant = (name: keyof typeof RUNDEN): boolean => {
    const eingabe = optionalNumber(form, name);
    return verhandlung && (eingabe === undefined ? (vorgaben[name] ?? 0) > 0 : eingabe !== 0);
  };
  return { optimiert: geplant('optimiertesAngebotKT'), final: geplant('finalesAngebotKT') };
}

function profilOptionen(ordnung: Vergabeordnung, verfahren: Verfahrensart) {
  const profil = VERGABEORDNUNGEN[ordnung];
  const art = profil.verfahren[verfahren];
  return {
    profil, art,
    bekanntmachung: Boolean(profil.bekanntmachungElektronisch && art?.teilnahmefrist),
    zugang: Boolean(profil.zugangsbedingungen),
    getrennt: dringlichkeitGetrennt(profil, art),
    ausnahme: profil.wartepflicht && art?.wartepflichtAusnahme === true,
  };
}

const aktiveSeiten = new WeakSet<Document>();

const phaseLabels: Record<Meilenstein['phase'], string> = {
  einholung: 'Angebotsphase',
  teilnahmewettbewerb: 'Teilnahmewettbewerb',
  verhandlung: 'Verhandlungsphase',
  bewertung: 'Bewertung',
  teststellung: 'Teststellung',
  zuschlag: 'Zuschlag',
};

// Die Phasenfarben der Zeitschiene stehen je Farbschema im CSS der Komponente
// (--phase-<id>); die Phase wird nur als data-phase an die Karte geschrieben.
const typeLabels: Record<Meilenstein['fristTyp'], string> = {
  gesetzlich: 'Gesetzliche Frist',
  praxis: 'Praxiswert',
  intern: 'Interne Planung',
  eingabe: 'Eingabe',
};

function field<T extends HTMLInputElement | HTMLSelectElement>(form: HTMLFormElement, name: string): T {
  const element = form.elements.namedItem(name);
  if (!(element instanceof HTMLInputElement) && !(element instanceof HTMLSelectElement)) {
    throw new Error(`Formularfeld ${name} fehlt.`);
  }
  return element as T;
}

function numberValue(form: HTMLFormElement, name: string, fallback = 0): number {
  const value = field<HTMLInputElement>(form, name).value;
  if (value === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function optionalNumber(form: HTMLFormElement, name: string): number | undefined {
  const value = field<HTMLInputElement>(form, name).value;
  if (value === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

/** Gesperrte Zeiträume dürfen ihre speicherbaren Werte für die nächste Auswahl behalten. */
function planZahl(form: HTMLFormElement, name: string, leer: number, aktiv: boolean): number {
  const wert = numberValue(form, name, leer);
  return aktiv || istDateiZahl(wert) ? wert : Number(field<HTMLInputElement>(form, name).defaultValue);
}

function planDatum(form: HTMLFormElement, name: string, aktiv: boolean): string | undefined {
  const wert = field<HTMLInputElement>(form, name).value;
  return wert && (aktiv || istGueltigesISODate(wert)) ? wert : undefined;
}

function planZahlOptional(form: HTMLFormElement, name: string, aktiv: boolean): number | undefined {
  const wert = optionalNumber(form, name);
  return aktiv || istDateiZahl(wert) ? wert : undefined;
}

export function todayISO(today = new Date()): string {
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDate(value: string): string {
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return value;
  return new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function isVersionBefore(version: string, target: string): boolean {
  const parse = (value: string): [number, number, number] | undefined => {
    const match = /^(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/.exec(value.trim());
    return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : undefined;
  };
  const current = parse(version);
  const expected = parse(target);
  if (!current || !expected) return false;
  for (let index = 0; index < current.length; index += 1) {
    if (current[index] !== expected[index]) return current[index] < expected[index];
  }
  return false;
}

function makeTextElement(tag: keyof HTMLElementTagNameMap, text: string, className?: string): HTMLElement {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function appendMilestoneDate(container: HTMLElement, milestone: Meilenstein): void {
  const start = document.createElement('time');
  start.dateTime = milestone.datum;
  start.textContent = formatDate(milestone.datum);
  container.append(start);

  if (milestone.bis !== undefined && milestone.dauerAT !== undefined) {
    const end = document.createElement('time');
    end.dateTime = milestone.bis;
    end.textContent = formatDate(milestone.bis);
    container.append(document.createTextNode(' – '), end, document.createTextNode(` (${milestone.dauerAT} AT)`));
  }
}

export function initFristenrechner(root: HTMLElement, optionen: RechnerOptionen): RechnerInstanz {
  const seite = root.ownerDocument;
  const menue = pruefeMenueOption(optionen.menue ?? (root.dataset.menue ? JSON.parse(root.dataset.menue) : 'aus'));
  if (aktiveSeiten.has(seite) || seite.querySelectorAll('[data-fristenrechner]').length > 1) {
    throw new Error('Es ist nur ein Fristenrechner je Seite und eine Initialisierung erlaubt.');
  }
  const { plattform, texte } = optionen;
  const form = root.querySelector<HTMLFormElement>('#schedule-form');
  const results = root.querySelector<HTMLElement>('#schedule-results');
  const tableBody = root.querySelector<HTMLTableSectionElement>('#schedule-table-body');
  const timeline = root.querySelector<HTMLOListElement>('#timeline');
  const resultSummary = root.querySelector<HTMLElement>('#result-summary');
  const resultRegelstand = root.querySelector<HTMLElement>('#result-regelstand');
  const resultBindefrist = root.querySelector<HTMLElement>('#result-bindefrist');
  const resultWarnings = root.querySelector<HTMLElement>('#result-warnings');
  const resultKonflikte = root.querySelector<HTMLElement>('#result-konflikte');
  const timelineSection = root.querySelector<HTMLElement>('.timeline-section');
  const tableSection = root.querySelector<HTMLElement>('.table-section');
  const formMessage = root.querySelector<HTMLElement>('#form-message');
  const storageStatus = root.querySelector<HTMLElement>('#storage-status');
  const projectFileMeta = root.querySelector<HTMLElement>('#project-file-meta');
  const printCustomer = root.querySelector<HTMLElement>('#print-customer');
  const printProject = root.querySelector<HTMLElement>('#print-project');
  const teststellungPanel = root.querySelector<HTMLElement>('[data-teststellung]');
  const praesentationPanel = root.querySelector<HTMLElement>('[data-praesentation]');
  const verhandlungRunde1Panel = root.querySelector<HTMLElement>('[data-verhandlung-runde1]');
  const verhandlungRunde2Panel = root.querySelector<HTMLElement>('[data-verhandlung-runde2]');
  const teilnahmeField = root.querySelector<HTMLElement>('[data-teilnahme-field]');
  const bewerberfragenField = root.querySelector<HTMLElement>('[data-bewerberfragen-field]');
  const teilnahmeBewertungField = root.querySelector<HTMLElement>('[data-teilnahme-bewertung-field]');
  const zwischenbewertungField = root.querySelector<HTMLElement>('[data-zwischenbewertung-field]');
  const einladungVersandField = root.querySelector<HTMLElement>('[data-einladung-versand-field]');
  const vuAnpassungRunde1Field = root.querySelector<HTMLElement>('[data-vu-anpassung-runde1-field]');
  const vuAnpassungRunde2Field = root.querySelector<HTMLElement>('[data-vu-anpassung-runde2-field]');
  const verhandlungsFelder = Array.from(root.querySelectorAll<HTMLElement>('[data-verhandlungs-field]'));
  const optimiertHinweis = root.querySelector<HTMLElement>('[data-optimiert-hinweis]');
  const finalHinweis = root.querySelector<HTMLElement>('[data-final-hinweis]');
  const startLabel = root.querySelector<HTMLElement>('[data-start-label]');
  const bindefristTageField = root.querySelector<HTMLElement>('[data-bindefrist-tage]');
  const bindefristTerminField = root.querySelector<HTMLElement>('[data-bindefrist-termin]');
  const exportMessage = root.querySelector<HTMLElement>('#export-message');
  const importMessage = root.querySelector<HTMLElement>('#import-message');
  const resetMessage = root.querySelector<HTMLElement>('#reset-message');
  const excelMessage = root.querySelector<HTMLElement>('#excel-message');
  const pdfMessage = root.querySelector<HTMLElement>('#pdf-message');
  const importAktion = root.querySelector<HTMLInputElement | HTMLButtonElement>('[data-project-import]');
  const resetButton = root.querySelector<HTMLButtonElement>('#reset-project');
  const exportActions = root.querySelector<HTMLElement>('.export-actions');
  const saveJsonButton = root.querySelector<HTMLButtonElement>('#save-json');
  const excelButton = root.querySelector<HTMLButtonElement>('#export-excel');
  const pdfButton = root.querySelector<HTMLButtonElement>('#export-pdf');
  const resultActionButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-requires-result]'));
  const elektronischLabel = root.querySelector<HTMLElement>('[data-elektronisch-label]');
  const elektronischHinweis = root.querySelector<HTMLElement>('[data-elektronisch-hinweis]');
  const bieterinfoField = root.querySelector<HTMLElement>('[data-bieterinfo-field]');
  const infoVersandField = root.querySelector<HTMLElement>('[data-infoversand-field]');
  const wartefristField = root.querySelector<HTMLElement>('[data-wartefrist-field]');
  const dringlichkeitHinweis = root.querySelector<HTMLElement>('[data-dringlichkeit-hinweis]');
  const startZusatz = root.querySelector<HTMLElement>('[data-start-zusatz]');
  const dringlichkeitLabel = root.querySelector<HTMLElement>('[data-dringlichkeit-label]');
  const teilnahmeCard = root.querySelector<HTMLElement>('[data-dringlichkeit-teilnahme-card]');
  const bekanntmachungCard = root.querySelector<HTMLElement>('[data-bekanntmachung-card]');
  const bekanntmachungLabel = root.querySelector<HTMLElement>('[data-bekanntmachung-label]');
  const bekanntmachungHinweis = root.querySelector<HTMLElement>('[data-bekanntmachung-hinweis]');
  const zugangCard = root.querySelector<HTMLElement>('[data-zugang-card]');
  const zugangHinweis = root.querySelector<HTMLElement>('[data-zugang-hinweis]');
  const ausnahmeCard = root.querySelector<HTMLElement>('[data-wartepflicht-ausnahme-card]');
  const aufforderungField = root.querySelector<HTMLElement>('[data-aufforderung-field]');

  if (!form || !results || !tableBody || !timeline || !resultSummary || !resultRegelstand || !resultBindefrist
    || !resultWarnings || !resultKonflikte || !timelineSection || !tableSection || !formMessage || !storageStatus || !projectFileMeta || !printCustomer || !printProject || !teststellungPanel
    || !praesentationPanel || !verhandlungRunde1Panel || !verhandlungRunde2Panel
    || !teilnahmeField || !bewerberfragenField || !teilnahmeBewertungField || !zwischenbewertungField
    || !einladungVersandField || !vuAnpassungRunde1Field || !vuAnpassungRunde2Field
    || verhandlungsFelder.length !== 2 || !optimiertHinweis || !finalHinweis || !startLabel
    || !bindefristTageField || !bindefristTerminField || !exportMessage || !exportActions
    || !saveJsonButton || !excelButton || !pdfButton
    || ![saveJsonButton, excelButton, pdfButton].every(button => resultActionButtons.includes(button))
    || root.querySelectorAll('[data-project-import]').length !== 1
    || !elektronischLabel || !elektronischHinweis
    || !bieterinfoField || !infoVersandField || !wartefristField || !dringlichkeitHinweis
    || !startZusatz || !dringlichkeitLabel || !teilnahmeCard || !bekanntmachungCard || !bekanntmachungLabel
    || !bekanntmachungHinweis || !zugangCard || !zugangHinweis || !ausnahmeCard
    || !aufforderungField || !importMessage || !resetMessage || !excelMessage || !pdfMessage || !importAktion || !resetButton) {
    throw new Error('Die Oberfläche des Fristenrechners ist unvollständig.');
  }

  aktiveSeiten.add(seite);
  let disposed = false;
  let geladen = false;
  let speichernGesperrt = false;
  let aenderungen = 0;
  let projektAktion = false;
  let dateiAuftrag = false;
  let speichernVorgemerkt = false;
  const abmelden: (() => void)[] = [];
  const speicher = speicherWarteschlange(plattform.speicher);
  const hoeren = (ziel: EventTarget, typ: string, fn: (event: Event) => void): void => {
    ziel.addEventListener(typ, fn);
    abmelden.push(() => ziel.removeEventListener(typ, fn));
  };
  let currentInput: ScheduleInput | undefined;
  let currentResult: ScheduleResult | undefined;
  let saveTimer: number | undefined;

  const zustand = (): Readonly<DateiAktionsZustand> => Object.freeze({
    geladen, beschaeftigt: dateiAuftrag, hatErgebnis: Boolean(currentResult),
    kannTeilen: Boolean(plattform.ausgabe.teilen), beendet: disposed,
  });
  const istErlaubt = (aktion: DateiAktion): boolean => !disposed && geladen && !dateiAuftrag
    && (aktion.art !== 'ausgabe' || (Boolean(currentInput && currentResult)
      && (aktion.weg !== 'teilen' || Boolean(plattform.ausgabe.teilen))));
  const beobachter = new Set<{ fn: (stand: Readonly<DateiAktionsZustand>) => void }>();
  let letzterStand = zustand();
  const benachrichtigen = (fn: (stand: Readonly<DateiAktionsZustand>) => void, stand: Readonly<DateiAktionsZustand>): void => {
    // Ein fremder Beobachter darf weder den Dateiauftrag noch das Aufräumen abbrechen.
    try { fn(stand); } catch { /* Der Beobachter verantwortet seine Fehlerbehandlung. */ }
  };
  const zustandMelden = (): void => {
    const stand = zustand();
    if (stand.geladen === letzterStand.geladen && stand.beschaeftigt === letzterStand.beschaeftigt
      && stand.hatErgebnis === letzterStand.hatErgebnis && stand.kannTeilen === letzterStand.kannTeilen
      && stand.beendet === letzterStand.beendet) return;
    letzterStand = stand;
    for (const beobachtung of Array.from(beobachter)) {
      // Rückrufe können abmelden, aufräumen oder einen neueren Stand auslösen.
      if (letzterStand !== stand) break;
      if (beobachter.has(beobachtung)) benachrichtigen(beobachtung.fn, stand);
    }
    if (disposed) beobachter.clear();
  };
  const setResultActionsEnabled = (enabled: boolean): void => {
    resultActionButtons.forEach((button) => {
      button.disabled = !enabled || dateiAuftrag || !geladen;
    });
    resetButton.disabled = dateiAuftrag || !geladen;
    // Ein Dateifeld darf während seines Klicks nicht disabled werden: sonst
    // kann der Browser die gerade angeforderte Auswahl unterdrücken. Weitere
    // Klicks sperrt der Handler mit preventDefault; der App-Button wird disabled.
    if (importAktion instanceof HTMLInputElement) {
      if (dateiAuftrag || !geladen) importAktion.setAttribute('aria-disabled', 'true');
      else importAktion.removeAttribute('aria-disabled');
    } else importAktion.disabled = dateiAuftrag || !geladen;
    zustandMelden();
  };
  const dateiAuftragBeginnen = (aktion: DateiAktion): boolean => {
    if (!istErlaubt(aktion)) return false;
    dateiAuftrag = true;
    setResultActionsEnabled(Boolean(currentResult));
    return !disposed;
  };
  const dateiAuftragBeenden = (): void => {
    if (disposed) return;
    dateiAuftrag = false;
    setResultActionsEnabled(Boolean(currentResult));
  };

  const eigeneEingaben = new Set<string>();
  const bindefristArt = (): BindefristArt => field<HTMLSelectElement>(form, 'bindefristArt').value === 'termin' ? 'termin' : 'tage';
  const readInput = (): ScheduleInput => {
    const vergabeordnung = field<HTMLSelectElement>(form, 'vergabeordnung').value as Vergabeordnung;
    const verfahrensart = field<HTMLSelectElement>(form, 'verfahrensart').value as Verfahrensart;
    const twoStage = verfahrensart === 'nicht_offen_mit_tnw' || verfahrensart === 'verhandlung_mit_tnw';
    const isNegotiated = verfahrensart === 'verhandlung_ohne_tnw' || verfahrensart === 'verhandlung_mit_tnw';
    const bindefristTage = optionalNumber(form, 'bindefristTage');
    const bindefristTermin = field<HTMLInputElement>(form, 'bindefristTermin').value || undefined;
    const abgabeUhrzeit = field<HTMLInputElement>(form, 'abgabeUhrzeit').value || undefined;
    const zwischenbewertungAT = optionalNumber(form, 'zwischenbewertungAT');
    const optimiertesAngebotKT = optionalNumber(form, 'optimiertesAngebotKT');
    const finalesAngebotKT = optionalNumber(form, 'finalesAngebotKT');
    const haken = (name: string) => field<HTMLInputElement>(form, name).checked;
    const runde1Aktiv = isNegotiated && haken('verhandlungRunde1Aktiv');
    const runde2Aktiv = runde1Aktiv && haken('verhandlungRunde2Aktiv');
    const teststellungAktiv = haken('teststellungAktiv');
    const praesentationAktiv = haken('praesentationAktiv');
    // Fester Aufforderungstermin nur bei Verfahren mit Teilnahmewettbewerb
    // (Kern 1.7.0) — Restwerte aus anderen Verfahrensarten nicht mitgeben
    const angebotsaufforderung = twoStage
      ? field<HTMLInputElement>(form, 'angebotsaufforderungTermin').value || undefined
      : undefined;

    const teilnahmeBewertungAT = planZahlOptional(form, 'teilnahmeBewertungAT', !angebotsaufforderung);
    const kennt = profilOptionen(vergabeordnung, verfahrensart);
    const zeitraum = (name: string, aktiv: boolean) => {
      const start = planDatum(form, name + 'Start', aktiv);
      return { aktiv, dauerAT: planZahl(form, name + 'DauerAT', 0, aktiv), ...(start ? { start } : {}) };
    };
    const optionen: ScheduleInput['optionen'] = {
      elektronischeAbgabe: haken('elektronischeAbgabe'),
      ...(kennt.bekanntmachung ? { elektronischeBekanntmachung: haken('elektronischeBekanntmachung') } : {}),
      ...(kennt.zugang && haken('besondereZugangsbedingungen') ? { besondereZugangsbedingungen: true } : {}),
      ortsbegehung: haken('ortsbegehung'),
      dringlichkeit: haken('dringlichkeit'),
      ...(kennt.getrennt ? { dringlichkeitTeilnahme: haken('dringlichkeitTeilnahme') } : {}),
      ...(kennt.ausnahme && haken('wartepflichtAusnahme') ? { wartepflichtAusnahme: true } : {}),
      versandBieterinformation: field<HTMLSelectElement>(form, 'versandBieterinformation').value as 'elektronisch' | 'postalisch',
      ...(abgabeUhrzeit ? { abgabeUhrzeit } : {}),
      teststellung: zeitraum('teststellung', teststellungAktiv),
      praesentation: zeitraum('praesentation', praesentationAktiv),
      verhandlungRunde1: zeitraum('verhandlungRunde1', runde1Aktiv),
      verhandlungRunde2: zeitraum('verhandlungRunde2', runde2Aktiv),
    };
    // Seit Kern 1.9.0 ist die Zwischenbewertung Voraussetzung jeder weiteren
    // Angebotsrunde — auch ohne Präsentation oder Bieterverhandlung. Ohne
    // weitere Angebotsrunde verwendet der Kern sie nur vor einer Präsentation;
    // eine Bieterverhandlung allein lässt er aus. Ein ausgeblendeter Restwert
    // darf den Kern weiterhin nicht erreichen.
    const runden = geplanteRunden(form, vergabeordnung, verfahrensart, optionen);
    const zwischenbewertungRelevant = praesentationAktiv || runden.optimiert || runden.final;
    const art = bindefristArt();
    const gilt = geltendeVorschlagsfelder({ vergabeordnung, verfahrensart, optionen }, art);
    return {
      vergabeordnung, verfahrensart, optionen,
      bundesland: field<HTMLSelectElement>(form, 'bundesland').value as Bundesland,
      bekanntmachung: field<HTMLInputElement>(form, 'bekanntmachung').value,
      ...(angebotsaufforderung ? { angebotsaufforderung } : {}),
      fristen: {
        angebotsfristKT: optionalNumber(form, 'angebotsfristKT'),
        ...(gilt.teilnahmefristKT ? { teilnahmefristKT: optionalNumber(form, 'teilnahmefristKT') } : {}),
        bieterfragenVorAngebotKT: optionalNumber(form, 'bieterfragenVorAngebotKT'),
        ...(twoStage ? { bewerberfragenVorTeilnahmeKT: optionalNumber(form, 'bewerberfragenVorTeilnahmeKT') } : {}),
        klarstellungVorAngebotKT: optionalNumber(form, 'klarstellungVorAngebotKT'),
        ...(gilt.wartefristKT ? { wartefristKT: optionalNumber(form, 'wartefristKT') } : {}),
        ...(isNegotiated && optimiertesAngebotKT !== undefined ? { optimiertesAngebotKT } : {}),
        ...(isNegotiated && finalesAngebotKT !== undefined ? { finalesAngebotKT } : {}),
        ...(art === 'termin' && bindefristTermin
          ? { bindefrist: { termin: bindefristTermin } }
          : gilt.bindefristTage && bindefristTage !== undefined
            ? { bindefrist: { tage: bindefristTage } }
            : {}),
      },
      interneFristen: {
        bewertungAT: numberValue(form, 'bewertungAT', 0),
        aufklaerungEntscheidungAT: numberValue(form, 'aufklaerungEntscheidungAT', 0),
        internerZuschlagAT: numberValue(form, 'internerZuschlagAT', 0),
        teststellungAuswertungAT: planZahl(form, 'teststellungAuswertungAT', 0, teststellungAktiv),
        ...(gilt.wartefristKT ? { infoVersandAT: numberValue(form, 'infoVersandAT', 0) } : {}),
        aufforderungVersandAT: numberValue(form, 'aufforderungVersandAT', 1),
        ...(isNegotiated ? { einladungVersandAT: planZahl(form, 'einladungVersandAT', 1, runde1Aktiv) } : {}),
        // Anpassung nach Runde 1 = vor der ERSTEN weiteren Angebotsrunde (optimiert
        // oder — Eingabeweise „optimiert leer, final n" — direkt final); nach
        // Runde 2 nur mit beiden Angebotsrunden (Kern 1.9.0)
        ...(runden.optimiert || runden.final ? { vuAnpassungRunde1AT: numberValue(form, 'vuAnpassungRunde1AT', 2) } : {}),
        ...(runden.optimiert && runden.final ? { vuAnpassungRunde2AT: numberValue(form, 'vuAnpassungRunde2AT', 2) } : {}),
        ...(twoStage && teilnahmeBewertungAT !== undefined ? { teilnahmeBewertungAT } : {}),
        ...(zwischenbewertungRelevant && zwischenbewertungAT !== undefined ? { zwischenbewertungAT } : {}),
      },
      projekt: {
        kunde: field<HTMLInputElement>(form, 'kunde').value.trim() || undefined,
        projektname: field<HTMLInputElement>(form, 'projektname').value.trim() || undefined,
        vergabenummer: field<HTMLInputElement>(form, 'vergabenummer').value.trim() || undefined,
      },
    };
  };

  const setInput = ({ input, formular }: ProjektDatei): void => {
    // Vergabeordnung vor der Verfahrensart setzen: sie bestimmt die
    // verfügbaren Verfahrensart-Optionen (ältere Projektdateien ohne
    // Vergabeordnung sind VgV, Kern < 1.5.0)
    field<HTMLSelectElement>(form, 'vergabeordnung').value = input.vergabeordnung ?? 'vgv';
    updateVerfahrensartOptionen();
    field<HTMLSelectElement>(form, 'verfahrensart').value = input.verfahrensart;
    field<HTMLSelectElement>(form, 'bundesland').value = input.bundesland;
    field<HTMLInputElement>(form, 'bekanntmachung').value = input.bekanntmachung;
    field<HTMLInputElement>(form, 'angebotsaufforderungTermin').value = input.angebotsaufforderung ?? '';
    field<HTMLInputElement>(form, 'elektronischeAbgabe').checked = input.optionen.elektronischeAbgabe;
    field<HTMLInputElement>(form, 'ortsbegehung').checked = input.optionen.ortsbegehung;
    field<HTMLInputElement>(form, 'dringlichkeit').checked = input.optionen.dringlichkeit;
    field<HTMLInputElement>(form, 'dringlichkeitTeilnahme').checked = input.optionen.dringlichkeitTeilnahme ?? input.optionen.dringlichkeit;
    field<HTMLInputElement>(form, 'elektronischeBekanntmachung').checked = input.optionen.elektronischeBekanntmachung ?? input.optionen.elektronischeAbgabe;
    field<HTMLInputElement>(form, 'besondereZugangsbedingungen').checked = input.optionen.besondereZugangsbedingungen ?? false;
    field<HTMLInputElement>(form, 'wartepflichtAusnahme').checked = input.optionen.wartepflichtAusnahme ?? false;
    field<HTMLSelectElement>(form, 'versandBieterinformation').value = input.optionen.versandBieterinformation;
    field<HTMLInputElement>(form, 'abgabeUhrzeit').value = input.optionen.abgabeUhrzeit ?? '';
    field<HTMLInputElement>(form, 'teststellungAktiv').checked = input.optionen.teststellung.aktiv;
    field<HTMLInputElement>(form, 'teststellungDauerAT').value = String(input.optionen.teststellung.dauerAT);
    field<HTMLInputElement>(form, 'teststellungStart').value = input.optionen.teststellung.start ?? '';
    field<HTMLInputElement>(form, 'praesentationAktiv').checked = input.optionen.praesentation?.aktiv ?? false;
    field<HTMLInputElement>(form, 'praesentationDauerAT').value = String(input.optionen.praesentation?.dauerAT ?? 2);
    field<HTMLInputElement>(form, 'praesentationStart').value = input.optionen.praesentation?.start ?? '';
    field<HTMLInputElement>(form, 'verhandlungRunde1Aktiv').checked = input.optionen.verhandlungRunde1?.aktiv ?? false;
    field<HTMLInputElement>(form, 'verhandlungRunde1DauerAT').value = String(input.optionen.verhandlungRunde1?.dauerAT ?? 3);
    field<HTMLInputElement>(form, 'verhandlungRunde1Start').value = input.optionen.verhandlungRunde1?.start ?? '';
    field<HTMLInputElement>(form, 'verhandlungRunde2Aktiv').checked = input.optionen.verhandlungRunde2?.aktiv ?? false;
    field<HTMLInputElement>(form, 'verhandlungRunde2DauerAT').value = String(input.optionen.verhandlungRunde2?.dauerAT ?? 3);
    field<HTMLInputElement>(form, 'verhandlungRunde2Start').value = input.optionen.verhandlungRunde2?.start ?? '';
    field<HTMLInputElement>(form, 'kunde').value = input.projekt?.kunde?.trim() ?? '';
    field<HTMLInputElement>(form, 'projektname').value = input.projekt?.projektname?.trim() ?? '';
    field<HTMLInputElement>(form, 'vergabenummer').value = input.projekt?.vergabenummer?.trim() ?? '';
    field<HTMLInputElement>(form, 'bewertungAT').value = String(input.interneFristen.bewertungAT);
    field<HTMLInputElement>(form, 'aufklaerungEntscheidungAT').value = String(input.interneFristen.aufklaerungEntscheidungAT);
    field<HTMLInputElement>(form, 'internerZuschlagAT').value = String(input.interneFristen.internerZuschlagAT);
    field<HTMLInputElement>(form, 'teststellungAuswertungAT').value = String(input.interneFristen.teststellungAuswertungAT);
    field<HTMLInputElement>(form, 'infoVersandAT').value = String(input.interneFristen.infoVersandAT ?? 0);
    field<HTMLInputElement>(form, 'aufforderungVersandAT').value = String(input.interneFristen.aufforderungVersandAT ?? 1);
    field<HTMLInputElement>(form, 'einladungVersandAT').value = String(input.interneFristen.einladungVersandAT ?? 1);
    field<HTMLInputElement>(form, 'vuAnpassungRunde1AT').value = String(input.interneFristen.vuAnpassungRunde1AT ?? 2);
    field<HTMLInputElement>(form, 'vuAnpassungRunde2AT').value = String(input.interneFristen.vuAnpassungRunde2AT ?? 2);
    field<HTMLInputElement>(form, 'teilnahmeBewertungAT').value = input.interneFristen.teilnahmeBewertungAT?.toString() ?? '';
    field<HTMLInputElement>(form, 'zwischenbewertungAT').value = input.interneFristen.zwischenbewertungAT?.toString() ?? '';
    field<HTMLInputElement>(form, 'bieterfragenVorAngebotKT').value = input.fristen?.bieterfragenVorAngebotKT?.toString() ?? '';
    field<HTMLInputElement>(form, 'klarstellungVorAngebotKT').value = input.fristen?.klarstellungVorAngebotKT?.toString() ?? '';
    // Frühere Dateien ohne Formularangaben laden die damaligen Feldvorschläge.
    // Bei gespeicherten Formularen bleibt ein ausdrücklich leer gelassenes Feld leer.
    const altvorgaben = formular ? undefined : defaultFristen(input.vergabeordnung ?? 'vgv', input.verfahrensart, input.optionen);
    for (const name of ['bewerberfragenVorTeilnahmeKT', 'optimiertesAngebotKT', 'finalesAngebotKT'] as const) {
      field<HTMLInputElement>(form, name).value = (input.fristen?.[name] ?? altvorgaben?.[name])?.toString() ?? '';
    }
    const stand = ladeVorschlagsfelder(input, formular);
    eigeneEingaben.clear();
    for (const name of stand.eigeneEingaben) eigeneEingaben.add(name);
    for (const name of FORMULAR_FELDER) field<HTMLInputElement>(form, name).value = stand.werte[name];
    field<HTMLSelectElement>(form, 'bindefristArt').value = stand.bindefristArt;
    field<HTMLInputElement>(form, 'bindefristTermin').value = input.fristen?.bindefrist?.termin ?? '';
    updateConditionalFields(true);
    // Gegenstandslose Angaben älterer Dateien haben nach dem Laden den Formular-Ausgangswert.
    const gelesen = readInput();
    const bedingteFelder = {
      angebotsaufforderungTermin: gelesen.angebotsaufforderung,
      bewerberfragenVorTeilnahmeKT: gelesen.fristen?.bewerberfragenVorTeilnahmeKT,
      optimiertesAngebotKT: gelesen.fristen?.optimiertesAngebotKT,
      finalesAngebotKT: gelesen.fristen?.finalesAngebotKT,
      infoVersandAT: gelesen.interneFristen.infoVersandAT,
      einladungVersandAT: gelesen.interneFristen.einladungVersandAT,
      vuAnpassungRunde1AT: gelesen.interneFristen.vuAnpassungRunde1AT,
      vuAnpassungRunde2AT: gelesen.interneFristen.vuAnpassungRunde2AT,
      teilnahmeBewertungAT: gelesen.interneFristen.teilnahmeBewertungAT,
      zwischenbewertungAT: gelesen.interneFristen.zwischenbewertungAT,
    };
    for (const [name, wert] of Object.entries(bedingteFelder)) {
      const eingabe = field<HTMLInputElement>(form, name);
      if (wert === undefined) eingabe.value = eingabe.defaultValue;
    }
  };

  /**
   * Verfahrensart-Optionen zur gewählten Vergabeordnung (die VSVgV kennt
   * z. B. kein offenes Verfahren). Bleibt die bisherige Auswahl verfügbar,
   * wird sie beibehalten, sonst gilt die erste Verfahrensart der Ordnung.
   */
  const updateVerfahrensartOptionen = (): void => {
    const vergabeordnung = field<HTMLSelectElement>(form, 'vergabeordnung').value as Vergabeordnung;
    const auswahl = field<HTMLSelectElement>(form, 'verfahrensart');
    const vorher = auswahl.value;
    const arten = verfahrenFuer(vergabeordnung);
    leerenUndAnhaengen(auswahl,
      ...arten.map((art) => {
        const option = document.createElement('option');
        option.value = art;
        option.textContent = VERGABEORDNUNGEN[vergabeordnung].verfahren[art]?.label ?? art;
        return option;
      }),
    );
    auswahl.value = arten.includes(vorher as Verfahrensart) ? vorher : arten[0];
  };

  const updateConditionalFields = (beimLaden = false): void => {
    const updateOptionalPanel = (panel: HTMLElement, checkboxName: string): void => {
      const active = field<HTMLInputElement>(form, checkboxName).checked;
      panel.hidden = !active;
      panel.querySelectorAll<HTMLInputElement>('input').forEach((input) => {
        input.disabled = !active;
      });
    };
    const procedure = field<HTMLSelectElement>(form, 'verfahrensart').value;
    const twoStage = procedure === 'nicht_offen_mit_tnw' || procedure === 'verhandlung_mit_tnw';
    const isNegotiated = procedure === 'verhandlung_ohne_tnw' || procedure === 'verhandlung_mit_tnw';

    const vergabeordnung = field<HTMLSelectElement>(form, 'vergabeordnung').value as Vergabeordnung;
    const kennt = profilOptionen(vergabeordnung, procedure as Verfahrensart);
    const { profil, art } = kennt;
    elektronischLabel.textContent = profil.elektronischLabel;
    elektronischHinweis.textContent = profil.elektronischHinweis;
    const setzeOptionskarte = (karte: HTMLElement, name: string, sichtbar: boolean) => {
      const eingabe = field<HTMLInputElement>(form, name);
      karte.hidden = !sichtbar;
      eingabe.disabled = !sichtbar;
      if (!sichtbar) eingabe.checked = eingabe.defaultChecked;
    };
    setzeOptionskarte(bekanntmachungCard, 'elektronischeBekanntmachung', kennt.bekanntmachung);
    setzeOptionskarte(zugangCard, 'besondereZugangsbedingungen', kennt.zugang);
    setzeOptionskarte(teilnahmeCard, 'dringlichkeitTeilnahme', kennt.getrennt);
    setzeOptionskarte(ausnahmeCard, 'wartepflichtAusnahme', kennt.ausnahme);
    if (profil.bekanntmachungElektronisch) {
      bekanntmachungLabel.textContent = profil.bekanntmachungElektronisch.label;
      bekanntmachungHinweis.textContent = profil.bekanntmachungElektronisch.hinweis;
    }
    const plan = readInput();
    if (profil.zugangsbedingungen) {
      const verlaengerung = zugangsVerlaengerung(vergabeordnung, plan.verfahrensart, {
        ...plan.optionen, besondereZugangsbedingungen: true,
      });
      zugangHinweis.textContent = verlaengerung ? profil.zugangsbedingungen.hinweis : profil.zugangsbedingungen.hinweisOhneVerlaengerung;
    }
    const mitWartefrist = wartefristGeplant(plan);
    if (!beimLaden && wartefristField.hidden && mitWartefrist) {
      for (const name of ['wartefristKT', 'infoVersandAT'] as const) {
        const eingabe = field<HTMLInputElement>(form, name);
        if (eingabe.value !== '' && !istDateiZahl(Number(eingabe.value))) {
          eingabe.value = name === 'wartefristKT' ? vorschlagswerte(plan).wartefristKT : eingabe.defaultValue;
          eigeneEingaben.delete(name);
        }
      }
    }
    bieterinfoField.hidden = infoVersandField.hidden = wartefristField.hidden = !mitWartefrist;
    field<HTMLSelectElement>(form, 'versandBieterinformation').disabled = !mitWartefrist;
    field<HTMLInputElement>(form, 'infoVersandAT').disabled = !mitWartefrist;
    field<HTMLInputElement>(form, 'wartefristKT').disabled = !mitWartefrist;

    // Verhandlungsrunden gibt es nur im Verhandlungsverfahren — im offenen
    // und nicht offenen Verfahren wird nicht verhandelt. Die Sperre steht VOR den Panel-Updates, damit ein beim
    // Verfahrenswechsel entfernter Haken im selben Lauf auch Panels und
    // Zwischenbewertung nachzieht.
    const runde1Checkbox = field<HTMLInputElement>(form, 'verhandlungRunde1Aktiv');
    runde1Checkbox.disabled = !isNegotiated;
    if (!isNegotiated) runde1Checkbox.checked = false;

    updateOptionalPanel(teststellungPanel, 'teststellungAktiv');
    updateOptionalPanel(praesentationPanel, 'praesentationAktiv');
    updateOptionalPanel(verhandlungRunde1Panel, 'verhandlungRunde1Aktiv');

    const runde1Aktiv = runde1Checkbox.checked;
    const runde2Aktiv = field<HTMLInputElement>(form, 'verhandlungRunde2Aktiv');
    runde2Aktiv.disabled = !runde1Aktiv;
    if (!runde1Aktiv) runde2Aktiv.checked = false;
    updateOptionalPanel(verhandlungRunde2Panel, 'verhandlungRunde2Aktiv');

    startLabel.textContent = startterminLabel(profil, art, 'formular');
    startZusatz.textContent = startterminZusatz(profil, art);
    startZusatz.hidden = !startZusatz.textContent;
    dringlichkeitLabel.textContent = kennt.getrennt ? 'Dringlichkeit: Angebotsfrist' : 'Begründete Dringlichkeit';
    const dringlichkeit = kennt.getrennt ? dringlichkeitsArtAngebot(art) : dringlichkeitsArt(art);
    dringlichkeitHinweis.textContent = {
      gesetzlich: kennt.getrennt ? 'Verkürzte Mindestfrist prüfen' : 'Verkürzte Mindestfristen prüfen',
      vorschlag: 'Kürzerer Fristvorschlag, keine gesetzliche Verkürzung',
      keine: 'Keine gesonderten Dringlichkeitsfristen in dieser Verfahrensart',
    }[dringlichkeit];
    teilnahmeField.hidden = !twoStage;
    field<HTMLInputElement>(form, 'teilnahmefristKT').disabled = !twoStage;
    bewerberfragenField.hidden = !twoStage;
    field<HTMLInputElement>(form, 'bewerberfragenVorTeilnahmeKT').disabled = !twoStage;

    // Fester Aufforderungstermin nur bei Verfahren mit Teilnahmewettbewerb
    // (Kern 1.7.0); ist er gesetzt, ersetzt er die Berechnung aus der
    // TNA-Bewertungszeit — die Zeile wird dann ausgeblendet
    const aufforderungTermin = field<HTMLInputElement>(form, 'angebotsaufforderungTermin');
    aufforderungField.hidden = !twoStage;
    aufforderungTermin.disabled = !twoStage;
    const hatFestenAufforderungstermin = twoStage && aufforderungTermin.value !== '';
    teilnahmeBewertungField.hidden = !twoStage || hatFestenAufforderungstermin;
    field<HTMLInputElement>(form, 'teilnahmeBewertungAT').disabled = !twoStage || hatFestenAufforderungstermin;

    // Kern 1.9.0: Bewertung vor jeder weiteren Angebotsrunde und, ohne weitere
    // Angebotsrunde, vor einer Präsentation. Es bleiben nur Zeiten sichtbar,
    // die sich aus Vergabeart, Fristwerten und Optionen ergeben.
    const praesentationAktiv = field<HTMLInputElement>(form, 'praesentationAktiv').checked;
    const runden = geplanteRunden(form, vergabeordnung, plan.verfahrensart, plan.optionen);
    const zwischenbewertungRelevant = praesentationAktiv || runden.optimiert || runden.final;
    zwischenbewertungField.hidden = !zwischenbewertungRelevant;
    field<HTMLInputElement>(form, 'zwischenbewertungAT').disabled = !zwischenbewertungRelevant;

    einladungVersandField.hidden = !runde1Aktiv;
    field<HTMLInputElement>(form, 'einladungVersandAT').disabled = !runde1Aktiv;
    // Runde-1-Anpassung vor der ersten weiteren Angebotsrunde, Runde-2-Anpassung
    // nur mit optimierten UND finalen Angeboten (wie der Kern)
    const ersteWeitereRunde = runden.optimiert || runden.final;
    const zweiteWeitereRunde = runden.optimiert && runden.final;
    vuAnpassungRunde1Field.hidden = !ersteWeitereRunde;
    field<HTMLInputElement>(form, 'vuAnpassungRunde1AT').disabled = !ersteWeitereRunde;
    vuAnpassungRunde2Field.hidden = !zweiteWeitereRunde;
    field<HTMLInputElement>(form, 'vuAnpassungRunde2AT').disabled = !zweiteWeitereRunde;

    // Ein leeres Feld rechnet nur dort mit einer Runde, wo der Kern sie als Vorgabe plant.
    const vorgaben = defaultFristen(vergabeordnung, plan.verfahrensart, plan.optionen);
    optimiertHinweis.textContent = rundenHinweis('optimiertesAngebotKT', vorgaben.optimiertesAngebotKT !== undefined);
    finalHinweis.textContent = rundenHinweis('finalesAngebotKT', vorgaben.finalesAngebotKT !== undefined);
    verhandlungsFelder.forEach((feld) => {
      feld.hidden = !isNegotiated;
      feld.querySelectorAll<HTMLInputElement>('input').forEach((input) => {
        input.disabled = !isNegotiated;
      });
    });

    const bindefristArt = field<HTMLSelectElement>(form, 'bindefristArt').value;
    const usesTermin = bindefristArt === 'termin';
    bindefristTageField.hidden = usesTermin;
    bindefristTerminField.hidden = !usesTermin;
    field<HTMLInputElement>(form, 'bindefristTage').disabled = usesTermin;
    field<HTMLInputElement>(form, 'bindefristTermin').disabled = !usesTermin;
  };

  const updateDefaultFields = (wartefristBehalten = false): void => {
    const input = readInput();
    const defaults = defaultFristen(input.vergabeordnung ?? 'vgv', input.verfahrensart, input.optionen);
    const vorschlag = vorschlagswerte(input);
    for (const name of ABHAENGIGE_FELDER) {
      if (name === 'wartefristKT' && eigeneEingaben.has(name) && wartefristBehalten) continue;
      eigeneEingaben.delete(name);
      field<HTMLInputElement>(form, name).value = vorschlag[name];
    }
    if (!eigeneEingaben.has('bindefristTage')) field<HTMLInputElement>(form, 'bindefristTage').value = vorschlag.bindefristTage;
    field<HTMLInputElement>(form, 'bieterfragenVorAngebotKT').value = String(defaults.bieterfragenVorAngebotKT);
    field<HTMLInputElement>(form, 'bewerberfragenVorTeilnahmeKT').value = defaults.bewerberfragenVorTeilnahmeKT?.toString() ?? '';
    field<HTMLInputElement>(form, 'klarstellungVorAngebotKT').value = String(defaults.klarstellungVorAngebotKT);
    const verhandlung = input.verfahrensart === 'verhandlung_mit_tnw' || input.verfahrensart === 'verhandlung_ohne_tnw';
    for (const name of ['optimiertesAngebotKT', 'finalesAngebotKT'] as const) {
      field<HTMLInputElement>(form, name).value = defaults[name]?.toString() ?? (verhandlung ? '10' : '');
    }
    updateConditionalFields();
  };

  const aktualisiereAbhaengigeVorschlaege = (name: typeof OPTIONSFELDER[number]): void => {
    const plan = readInput();
    const zuvor = { ...plan.optionen };
    if (name === 'versandBieterinformation') {
      zuvor[name] = zuvor[name] === 'elektronisch' ? 'postalisch' : 'elektronisch';
    } else {
      zuvor[name] = !zuvor[name];
    }
    const alt = vorschlagswerte({ ...plan, optionen: zuvor });
    const neu = vorschlagswerte(plan);
    for (const feld of ABHAENGIGE_FELDER) {
      const eingabe = field<HTMLInputElement>(form, feld);
      if (alt[feld] !== neu[feld] && !eigeneEingaben.has(feld) && eingabe.value === alt[feld]) eingabe.value = neu[feld];
    }
  };

  const renderWarnings = (result: ScheduleResult): void => {
    const warnings = [
      ...result.warnungen,
      ...result.meilensteine.flatMap((milestone) => milestone.warnungen),
    ].filter((value, index, all) => all.indexOf(value) === index);
    leerenUndAnhaengen(resultWarnings);
    resultWarnings.hidden = warnings.length === 0;
    if (!warnings.length) return;

    const list = document.createElement('ul');
    warnings.forEach((warning) => list.append(makeTextElement('li', warning)));
    resultWarnings.append(list);
  };

  const renderTimeline = (result: ScheduleResult): void => {
    leerenUndAnhaengen(timeline);
    if (!result.phasen.length) return;

    const milestonesById = new Map(result.meilensteine.map((milestone) => [milestone.id, milestone]));
    result.phasen.forEach((phase, index) => {
      const item = document.createElement('li');
      item.className = 'timeline-phase';
      item.dataset.phase = phase.id;

      const order = makeTextElement('span', `Phase ${index + 1}`, 'timeline-phase-order');
      const header = document.createElement('header');
      header.append(
        order,
        makeTextElement('strong', phase.label),
      );
      const range = document.createElement('span');
      range.append(createDateRange(phase));
      header.append(range);

      const milestoneList = document.createElement('ol');
      milestoneList.className = 'timeline-milestones';
      phase.meilensteine.forEach((milestoneId) => {
        const milestone = milestonesById.get(milestoneId);
        if (!milestone) return;
        const milestoneItem = document.createElement('li');
        const date = makeTextElement('span', '', 'milestone-date');
        appendMilestoneDate(date, milestone);
        milestoneItem.append(date, makeTextElement('span', milestone.label));
        milestoneList.append(milestoneItem);
      });

      item.append(header, milestoneList);
      timeline.append(item);
    });
  };

  const createDateRange = (phase: PhasenBlock): DocumentFragment => {
    const fragment = document.createDocumentFragment();
    const start = document.createElement('time');
    start.dateTime = phase.von;
    start.textContent = formatDate(phase.von);
    fragment.append(start);
    if (phase.bis !== phase.von) {
      const end = document.createElement('time');
      end.dateTime = phase.bis;
      end.textContent = formatDate(phase.bis);
      fragment.append(document.createTextNode(' – '), end);
    }
    return fragment;
  };

  const renderTable = (result: ScheduleResult): void => {
    leerenUndAnhaengen(tableBody);
    const phaseNames = new Map(result.phasen.map((phase) => [phase.id, phase.label]));
    const kompakt = root.dataset.ansicht === 'kompakt';
    // Ausdrückliche Rollen: In der Kartenansicht schmaler Fenster werden Zeilen und
    // Zellen als Blöcke dargestellt; die Tabellensemantik bleibt dadurch erhalten.
    const cell = (): HTMLTableCellElement => {
      const element = document.createElement('td');
      if (kompakt) element.setAttribute('role', 'cell');
      return element;
    };
    result.meilensteine.forEach((milestone) => {
      const row = document.createElement('tr');
      if (kompakt) row.setAttribute('role', 'row');
      const dateCell = cell();
      appendMilestoneDate(dateCell, milestone);

      const labelCell = cell();
      labelCell.append(makeTextElement('span', milestone.label, 'milestone-label'));
      milestone.warnungen.forEach((warning) => {
        labelCell.append(makeTextElement('div', warning, 'milestone-warning'));
      });

      const typeCell = cell();
      typeCell.append(makeTextElement('span', typeLabels[milestone.fristTyp], 'type-badge'));
      const phase = phaseNames.get(milestone.phase) ?? phaseLabels[milestone.phase];
      typeCell.append(document.createElement('br'), kompakt
        ? makeTextElement('span', phase, 'milestone-phase')
        : document.createTextNode(phase));

      const detailCell = cell();
      detailCell.append(document.createTextNode(milestone.rechenweg));
      if (milestone.rechtsgrundlage) {
        detailCell.append(document.createElement('br'), makeTextElement('strong', milestone.rechtsgrundlage));
      }
      row.append(dateCell, labelCell, typeCell, detailCell);
      tableBody.append(row);
    });
  };

  const projektstand = () => {
    const input = readInput();
    return { input, formular: formularAngaben(input, bindefristArt(), eigeneEingaben) };
  };
  const aktuellesJson = () => {
    const { input, formular } = projektstand();
    return projektJson(input, plattform.zeit(), formular);
  };
  const loescheExportHinweis = () => {
    if (exportMessage.textContent === EXPORT_UNGUELTIG) exportMessage.textContent = '';
  };
  let speicherAuftrag = 0;
  const persist = (): void => {
    if (disposed || !geladen || speichernGesperrt) return;
    if (projektAktion) { speichernVorgemerkt = true; return; }
    const auftrag = ++speicherAuftrag;
    try {
      const json = aktuellesJson();
      loescheExportHinweis();
      void speicher.schreiben(json).then(() => {
        if (!disposed && auftrag === speicherAuftrag) storageStatus.textContent = 'Zuletzt automatisch gespeichert: gerade eben.';
      }, () => {
        if (!disposed && auftrag === speicherAuftrag) storageStatus.textContent = texte.speicherNichtVerfuegbar;
      });
    } catch (error) {
      storageStatus.textContent = error instanceof UngueltigeProjekteingabe ? NICHT_GESPEICHERT
        : error instanceof PlattformFehler ? error.message : texte.speicherNichtVerfuegbar;
    }
  };

  // min-Attribute der festen Starttermine aus den frühestmöglichen Terminen
  // des Kerns: Der Kalender bietet zu frühe Daten gar nicht erst an. Getippte oder durch andere
  // Eingaben veraltete Werte fängt die Konfliktprüfung ab.
  const setzeStartMinima = (result: ScheduleResult): void => {
    const zuordnung = [
      ['teststellung', 'teststellungStart'],
      ['praesentation', 'praesentationStart'],
      ['verhandlungRunde1', 'verhandlungRunde1Start'],
      ['verhandlungRunde2', 'verhandlungRunde2Start'],
      ['angebotsaufforderung', 'angebotsaufforderungTermin'],
    ] as const;
    for (const [option, feldName] of zuordnung) {
      const eingabe = field<HTMLInputElement>(form, feldName);
      const fruehestens = result.fruehesteStarts[option];
      if (fruehestens) {
        eingabe.min = fruehestens;
      } else {
        eingabe.removeAttribute('min');
      }
    }
  };

  const renderKonflikte = (result: ScheduleResult): boolean => {
    leerenUndAnhaengen(resultKonflikte);
    resultKonflikte.hidden = result.konflikte.length === 0;
    if (!result.konflikte.length) return false;
    resultKonflikte.append(makeTextElement('p', 'Kein Terminplan berechenbar — bitte die festen Starttermine korrigieren:'));
    const list = document.createElement('ul');
    result.konflikte.forEach((konflikt) => list.append(makeTextElement('li', konflikt.text)));
    resultKonflikte.append(list);
    return true;
  };

  /** Rendert das Ergebnis; liefert false, wenn wegen Startkonflikten kein
      Terminplan angezeigt wird. */
  const render = (input: ScheduleInput, shouldPersist = true): boolean => {
    const result = calculateSchedule(input);
    resultRegelstand.textContent = regelstandText(result);
    currentInput = input;
    setzeStartMinima(result);
    if (renderKonflikte(result)) {
      // Harte Eingabekonflikte: keinen (unsinnigen) Terminplan anzeigen
      // und keine Exporte anbieten;
      // die ganzen Sektionen verbergen — eine leere Tabelle samt Kopfzeile
      // wäre irreführend.
      currentResult = undefined;
      setResultActionsEnabled(false);
      if (disposed) return false;
      resultWarnings.hidden = true;
      leerenUndAnhaengen(resultWarnings);
      resultBindefrist.hidden = true;
      resultBindefrist.textContent = '';
      leerenUndAnhaengen(timeline);
      leerenUndAnhaengen(tableBody);
      timelineSection.hidden = true;
      tableSection.hidden = true;
      const projectLabel = input.projekt?.projektname || input.projekt?.vergabenummer || 'Unbenanntes Projekt';
      printCustomer.textContent = input.projekt?.kunde?.trim() || '—';
      printProject.textContent = input.projekt?.projektname?.trim() || '—';
      resultSummary.textContent = `${projectLabel} · Kein Terminplan — feste Starttermine prüfen.`;
      if (shouldPersist) persist();
      return false;
    }
    timelineSection.hidden = false;
    tableSection.hidden = false;
    currentResult = result;
    setResultActionsEnabled(true);
    if (disposed) return false;
    renderWarnings(result);
    renderTimeline(result);
    renderTable(result);
    if (result.bindefrist) {
      resultBindefrist.hidden = false;
      resultBindefrist.textContent = `Bindefrist: Endtermin ${formatDate(result.bindefrist.termin)} · Dauer ${result.bindefrist.tage} KT ab Angebotsabgabe ${formatDate(result.bindefrist.basis)}.`;
    } else {
      resultBindefrist.hidden = true;
      resultBindefrist.textContent = '';
    }
    const start = result.phasen[0]?.von ?? result.meilensteine[0]?.datum;
    const end = result.phasen[result.phasen.length - 1]?.bis ?? result.meilensteine[result.meilensteine.length - 1]?.datum;
    const projectLabel = input.projekt?.projektname || input.projekt?.vergabenummer || 'Unbenanntes Projekt';
    printCustomer.textContent = input.projekt?.kunde?.trim() || '—';
    printProject.textContent = input.projekt?.projektname?.trim() || '—';
    resultSummary.textContent = start && end
      ? `${projectLabel} · ${result.meilensteine.length} Meilensteine · ${formatDate(start)} bis ${formatDate(end)}`
      : `${projectLabel} · Noch kein belastbarer Terminplan.`;
    if (shouldPersist) persist();
    return true;
  };

  const showProjectFileMeta = (file: ProjektDatei): void => {
    projectFileMeta.hidden = false;
    const migrationHint = isVersionBefore(file.rechenkernVersion, '1.10.0');
    projectFileMeta.classList.toggle('project-file-meta--migration', migrationHint);
    leerenUndAnhaengen(projectFileMeta, document.createTextNode(
      `Projektdatei: Rechenkern ${file.rechenkernVersion} · Rechtsstand: ${file.rechtsstand}`,
    ));
    if (isVersionBefore(file.rechenkernVersion, KERN_1_9_VERSION)) {
      projectFileMeta.append(
        document.createElement('br'),
        makeTextElement('strong', 'Hinweis: '),
        document.createTextNode('Rechenkern 1.9.0 verwendet neue Standardwerte für Versand- und Anpassungszeiten; dadurch können sich Termine verschieben.'),
      );
    }
    if (migrationHint) {
      projectFileMeta.append(document.createElement('br'), makeTextElement('strong', 'Hinweis: '),
        document.createTextNode('Rechenkern 1.10.0 unterscheidet weitere Optionen (Dringlichkeit je Frist, Zugang zu den Vergabeunterlagen, Ausnahme von der Wartepflicht) und prüft einzelne Abstände anders; Warnungen und einzelne Termine können abweichen.'));
    }
  };

  const schedulePersist = (): void => {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => {
      if (!disposed) persist();
    }, 350);
  };

  hoeren(form, 'submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const erfolgreich = render(readInput());
    if (disposed) return;
    // Statuszeile konfliktabhängig — keine falsche Erfolgsmeldung in der
    // aria-live-Region
    formMessage.textContent = erfolgreich
      ? 'Terminplan aktualisiert.'
      : 'Kein Terminplan berechenbar — bitte die festen Starttermine korrigieren.';
    results.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    (erfolgreich ? root.querySelector<HTMLElement>('#results-heading') : resultKonflikte)?.focus({ preventScroll: true });
  });

  hoeren(form, 'input', (event) => {
    aenderungen += 1;
    const feld = event.target;
    if (feld instanceof HTMLInputElement && FORMULAR_FELDER.some(name => name === feld.name)) eigeneEingaben.add(feld.name);
    // Die Felder der weiteren Angebotsrunden bestimmen, welche Bearbeitungszeiten
    // gelten. Das Speichern liest das Formular schon während der Eingabe; die
    // abhängigen Felder folgen deshalb im selben Augenblick und nicht erst beim
    // Verlassen des Felds.
    if (feld instanceof HTMLInputElement && feld.name in RUNDEN) updateConditionalFields();
    schedulePersist();
  });
  hoeren(form, 'change', (event) => {
    aenderungen += 1;
    const target = event.target;
    if (!(target instanceof HTMLInputElement) && !(target instanceof HTMLSelectElement)) return;
    if (target.name === 'vergabeordnung') {
      // Erst die verfügbaren Verfahrensarten nachziehen, dann Felder/Defaults
      updateVerfahrensartOptionen();
    }
    if (target.name === 'vergabeordnung' || target.name === 'verfahrensart') {
      const warVerborgen = wartefristField.hidden;
      updateConditionalFields();
      updateDefaultFields(Boolean(warVerborgen || wartefristField.hidden));
    }
    const option = OPTIONSFELDER.find(name => name === target.name);
    if (option) {
      updateConditionalFields();
      aktualisiereAbhaengigeVorschlaege(option);
    }
    if (['teststellungAktiv', 'praesentationAktiv', 'verhandlungRunde1Aktiv', 'verhandlungRunde2Aktiv', 'bindefristArt', 'angebotsaufforderungTermin', 'optimiertesAngebotKT', 'finalesAngebotKT', 'wartepflichtAusnahme'].includes(target.name)) {
      updateConditionalFields();
    }
    schedulePersist();
    if (field<HTMLInputElement>(form, 'bekanntmachung').value) {
      // Statuszeile nachziehen: eine erfolgreiche Live-Neuberechnung räumt
      // eine stehengebliebene Konfliktmeldung ab
      const erfolgreich = render(readInput(), false);
      if (disposed) return;
      formMessage.textContent = erfolgreich
        ? ''
        : 'Kein Terminplan berechenbar — bitte die festen Starttermine korrigieren.';
    }
  });

  const groessenOderFehler = (error: unknown, sonst: string): string =>
    error instanceof PlattformFehler && error.code === 'zu-gross' ? error.message : sonst;
  const stoppeSpeichern = async (): Promise<void> => {
    window.clearTimeout(saveTimer);
    await speicher.beruhigen();
  };
  const projektAktionBeenden = (): void => {
    projektAktion = false;
    if (speichernVorgemerkt && !disposed) {
      speichernVorgemerkt = false;
      schedulePersist();
    }
  };

  const neuesProjekt = async (): Promise<void> => {
    if (!dateiAuftragBeginnen({ art: 'neues-projekt' })) return;
    projektAktion = true;
    try {
      if (!await plattform.zuruecksetzenBestaetigen() || disposed) return;
      resetMessage.textContent = 'Projekt wird zurückgesetzt …';
      await stoppeSpeichern();
      if (disposed) return;
      await speicher.entfernen();
      if (disposed) return;
      form.reset();
      eigeneEingaben.clear();
      field<HTMLInputElement>(form, 'bekanntmachung').value = plattform.zeit().kalendertag;
      // reset() stellt die Vergabeordnung auf VgV zurück; die per DOM
      // ersetzten Verfahrensart-Optionen tragen aber kein defaultSelected —
      // ohne explizites Setzen bliebe z. B. nach einem VSVgV-Projekt
      // „nicht offen" stehen statt des Ausgangswerts „offen"
      field<HTMLSelectElement>(form, 'vergabeordnung').value = 'vgv';
      updateVerfahrensartOptionen();
      field<HTMLSelectElement>(form, 'verfahrensart').value = 'offen';
      updateConditionalFields();
      updateDefaultFields();
      render(readInput(), false);
      if (disposed) return;
      speichernGesperrt = false;
      // Der neue Stand wird vor dem Freigeben weiterer Projektaktionen geschrieben.
      await speicher.schreiben(aktuellesJson());
      if (disposed) return;
      loescheExportHinweis();
      formMessage.textContent = '';
      importMessage.textContent = '';
      resetMessage.textContent = 'Neues Projekt angelegt.';
      storageStatus.textContent = 'Zuletzt automatisch gespeichert: gerade eben.';
      projectFileMeta.hidden = true;
      projectFileMeta.textContent = '';
      projectFileMeta.classList.remove('project-file-meta--migration');
    } catch {
      if (!disposed) resetMessage.textContent = 'Das Projekt konnte nicht vollständig zurückgesetzt und gespeichert werden. Bitte versuchen Sie es erneut.';
    } finally {
      projektAktionBeenden();
      dateiAuftragBeenden();
    }
  };

  let adapterKlickErlaubt = false;
  const projektImportieren = async (): Promise<void> => {
    if (!dateiAuftragBeginnen({ art: 'import' })) return;
    projektAktion = true;
    const vorher = importMessage.textContent;
    let geoeffnet = false;
    importMessage.textContent = 'Projektdatei auswählen …';
    try {
      // Nur der erste synchrone Klick aus waehlen darf die bereits gesperrte
      // Dateifeld-UI passieren. Die Erlaubnis endet vor dem ersten await.
      let auswahlAuftrag: ReturnType<typeof plattform.import.waehlen>;
      adapterKlickErlaubt = importAktion instanceof HTMLInputElement;
      try {
        auswahlAuftrag = plattform.import.waehlen({ mime: 'application/json', endungen: ['.json'], maxBytes: MAX_PROJEKT_BYTES });
      } finally { adapterKlickErlaubt = false; }
      const auswahl = await auswahlAuftrag;
      if (disposed) return;
      if (auswahl.status === 'abgebrochen') { importMessage.textContent = vorher; return; }
      pruefeProjektGroesse(auswahl.wert.text);
      const parsed = parseProjektDatei(auswahl.wert.text);
      if (!parsed.ok) { importMessage.textContent = parsed.fehler.join(' '); return; }
      await stoppeSpeichern();
      if (disposed) return;
      setInput(parsed.datei);
      geoeffnet = true;
      // Über das Formular normalisiert rendern — readInput wendet die
      // Relevanz-Guards an (z. B. zwischenbewertungAT ohne Präsentation,
      // Verhandlung und optimierte Angebotsrunde), damit Restwerte aus der
      // Datei weder den Kern erreichen noch reexportiert werden
      render(readInput(), false);
      if (disposed) return;
      showProjectFileMeta(parsed.datei);
      formMessage.textContent = currentResult ? '' : 'Kein Terminplan berechenbar — bitte die festen Starttermine korrigieren.';
      resetMessage.textContent = '';
      speichernGesperrt = false;
      await speicher.schreiben(aktuellesJson());
      if (disposed) return;
      loescheExportHinweis();
      importMessage.textContent = `Projektdatei geöffnet (Rechenkern ${parsed.datei.rechenkernVersion}, Rechtsstand: ${parsed.datei.rechtsstand}).`;
      storageStatus.textContent = 'Zuletzt automatisch gespeichert: gerade eben.';
    } catch (error) {
      if (!disposed) {
        importMessage.textContent = geoeffnet
          ? 'Die Projektdatei ist geöffnet, konnte aber nicht automatisch gespeichert werden. Exportieren Sie die Eingaben zur Sicherung.'
          : groessenOderFehler(error, 'Die Projektdatei konnte nicht vollständig geladen und gespeichert werden. Bitte versuchen Sie es erneut.');
        if (geoeffnet) storageStatus.textContent = texte.speicherNichtVerfuegbar;
      }
    } finally { projektAktionBeenden(); dateiAuftragBeenden(); }
  };
  hoeren(resetButton, 'click', () => { void neuesProjekt(); });
  hoeren(importAktion, 'click', (event) => {
    if (adapterKlickErlaubt) { adapterKlickErlaubt = false; return; }
    if (!istErlaubt({ art: 'import' })) { event.preventDefault(); return; }
    void projektImportieren();
  });

  const ausgabeAktionen: { format: AusgabeFormat; weg: AusgabeWeg; button: HTMLButtonElement; message: HTMLElement }[] = [
    { format: 'projekt', weg: 'exportieren', button: saveJsonButton, message: exportMessage },
    { format: 'excel', weg: 'exportieren', button: excelButton, message: excelMessage },
    { format: 'pdf', weg: 'exportieren', button: pdfButton, message: pdfMessage },
  ];
  const ausgeben = async (format: AusgabeFormat, weg: AusgabeWeg): Promise<void> => {
    const darstellung = ausgabeAktionen.find(aktion => aktion.format === format && aktion.weg === weg);
    if (!darstellung || !dateiAuftragBeginnen({ art: 'ausgabe', format, weg })) return;
    try {
      await runDateiAusgabe(format, weg, darstellung.button, darstellung.message, () => {
        const stand = format === 'projekt' ? projektstand() : { input: currentInput! };
        return { ...stand, result: currentResult, zeit: plattform.zeit() };
      }, optionen, () => !disposed, () => {
        speicherAuftrag++;
        storageStatus.textContent = NICHT_GESPEICHERT;
      });
    } finally { dateiAuftragBeenden(); }
  };
  for (const { format, message } of ausgabeAktionen.slice()) {
    if (plattform.ausgabe.teilen) {
      const teilen = seite.createElement('button');
      teilen.setAttribute('type', 'button');
      teilen.setAttribute('id', format === 'projekt' ? 'share-json' : `share-${format}`);
      teilen.setAttribute('data-file-share', format);
      teilen.setAttribute('data-requires-result', '');
      teilen.className = 'button button-secondary';
      teilen.textContent = ausgabeBeschriftung(format, 'teilen');
      exportActions.append(teilen);
      resultActionButtons.push(teilen);
      ausgabeAktionen.push({ format, weg: 'teilen', button: teilen, message });
      abmelden.push(() => teilen.remove());
    }
  }
  for (const { format, weg, button } of ausgabeAktionen) {
    hoeren(button, 'click', () => { void ausgeben(format, weg); });
  }
  const aktionen: RechnerAktionen = {
    ausgeben, projektImportieren, neuesProjekt, zustand, istErlaubt,
    beobachten(fn) {
      if (disposed) return () => {};
      const beobachtung = { fn };
      beobachter.add(beobachtung);
      benachrichtigen(fn, zustand());
      return () => { beobachter.delete(beobachtung); };
    },
  };
  if (menue !== 'aus') {
    // Dateimetadaten bleiben lesbar, werden nach dem Einblenden des Hintergrunds
    // aber nicht erneut als Status angeboten. Import- und Aktionsmeldungen
    // behalten ihre eigenen Live-Regionen, auch unmittelbar nach dem Schließen.
    const metaAttribute = ['role', 'aria-live'].map(name => [name, projectFileMeta.getAttribute(name)] as const);
    metaAttribute.forEach(([name]) => projectFileMeta.removeAttribute(name));
    const menueAbbauen = erzeugeMenue(root, menue, aktionen, plattform.zurueck);
    abmelden.push(() => {
      menueAbbauen();
      for (const [name, wert] of metaAttribute) {
        if (wert === null) projectFileMeta.removeAttribute(name); else projectFileMeta.setAttribute(name, wert);
      }
    });
  }
  field<HTMLInputElement>(form, 'bekanntmachung').value = plattform.zeit().kalendertag;
  updateVerfahrensartOptionen();
  updateConditionalFields();
  updateDefaultFields();
  render(readInput(), false);
  storageStatus.textContent = 'Gespeichertes Projekt wird geladen …';
  void (async () => {
    try {
      const saved = await plattform.speicher.lesen();
      if (disposed) return;
      if (saved !== null) {
        pruefeProjektGroesse(saved);
        const parsed = parseProjektDatei(saved);
        if (!parsed.ok) {
          speichernGesperrt = true;
          storageStatus.textContent = 'Das gespeicherte Projekt konnte nicht gelesen werden und bleibt erhalten. Importieren Sie eine Projektdatei oder setzen Sie das Projekt zurück. ' + parsed.fehler.join(' ');
          return;
        }
        if (aenderungen === 0) {
          setInput(parsed.datei);
          // normalisiert wie beim Import einer Projektdatei
          render(readInput(), false);
          if (disposed) return;
          showProjectFileMeta(parsed.datei);
          // TT.MM.JJJJ mit führenden Nullen — toLocaleString('de-DE') allein
          // liefert z. B. „23.7.2026“
          storageStatus.textContent = `Lokales Projekt geladen (${new Intl.DateTimeFormat('de-DE', {
            day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
          }).format(new Date(parsed.datei.gespeichertAm))} Uhr).`;
          return;
        }
      }
      geladen = true;
      persist();
    } catch (error) {
      speichernGesperrt = true;
      if (!disposed) {
        storageStatus.textContent = error instanceof PlattformFehler && error.code === 'zu-gross'
          ? error.message + ' Ein vorhandenes Projekt bleibt erhalten. Importieren Sie eine Projektdatei oder setzen Sie das Projekt zurück.'
          : texte.speicherNichtVerfuegbar + ' Ein vorhandenes Projekt bleibt erhalten. Sie können weiter rechnen und die Eingaben als Projektdatei exportieren.';
      }
    } finally { if (!disposed) { geladen = true; setResultActionsEnabled(Boolean(currentResult)); } }
  })();

  return {
    aktionen,
    dispose() {
      if (disposed) return;
      disposed = true;
      dateiAuftrag = false;
      window.clearTimeout(saveTimer);
      abmelden.forEach(fn => fn());
      // Während eines bereits begonnenen Schreibvorgangs darf keine neue Instanz
      // denselben Speicher übernehmen. Wartende alte Aufträge werden verworfen.
      void speicher.dispose().then(() => aktiveSeiten.delete(seite));
      zustandMelden();
    },
  };
}
