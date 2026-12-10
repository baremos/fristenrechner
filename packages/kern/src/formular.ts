/** Speichert die für den Plan geltenden Vorschlagsfelder und stellt ihren Eingabestand wieder her. */
import type { BindefristArt, FormularFeld, ProjektDatei, ScheduleInput } from './api.js';
import { defaultFristen, VERGABEORDNUNGEN, verfahrensProfil } from './fristen.js';
import { FORMULAR_FELDER } from './projekt.js';

export type PlanAngaben = Pick<ScheduleInput, 'vergabeordnung' | 'verfahrensart' | 'optionen'>;

export interface VorschlagsfeldStand {
  bindefristArt: BindefristArt;
  werte: Record<FormularFeld, string>;
  eigeneEingaben: FormularFeld[];
}

/** Wartepflicht nach § 134 Abs. 2 GWB mit der Ausnahme nach Abs. 3 Satz 1. */
export function wartefristGeplant(plan: PlanAngaben): boolean {
  const vergabeordnung = plan.vergabeordnung ?? 'vgv';
  if (VERGABEORDNUNGEN[vergabeordnung]?.wartepflicht !== true) return false;
  const profil = verfahrensProfil(vergabeordnung, plan.verfahrensart);
  return !(profil?.wartepflichtAusnahme === true && plan.optionen.wartepflichtAusnahme === true);
}

export function geltendeVorschlagsfelder(plan: PlanAngaben, bindefristArt: BindefristArt): Record<FormularFeld, boolean> {
  const profil = verfahrensProfil(plan.vergabeordnung ?? 'vgv', plan.verfahrensart);
  return {
    teilnahmefristKT: profil?.teilnahmefrist !== undefined,
    angebotsfristKT: true,
    wartefristKT: wartefristGeplant(plan),
    bindefristTage: bindefristArt === 'tage',
  };
}

export function vorschlagswerte(plan: PlanAngaben): Record<FormularFeld, string> {
  const vorschlag = defaultFristen(plan.vergabeordnung ?? 'vgv', plan.verfahrensart, plan.optionen);
  return {
    teilnahmefristKT: vorschlag.teilnahmefristKT?.toString() ?? '',
    angebotsfristKT: String(vorschlag.angebotsfristKT),
    wartefristKT: vorschlag.wartefristKT?.toString() ?? '',
    bindefristTage: String(vorschlag.bindefristVorschlagKT),
  };
}

export function bindefristArtAus(input: ScheduleInput, formular?: ProjektDatei['formular']): BindefristArt {
  const bindefrist = input.fristen?.bindefrist;
  if (bindefrist?.termin !== undefined) return 'termin';
  if (bindefrist?.tage !== undefined) return 'tage';
  return formular?.bindefristArt ?? 'tage';
}

export function ladeVorschlagsfelder(input: ScheduleInput, formular?: ProjektDatei['formular']): VorschlagsfeldStand {
  const bindefristArt = bindefristArtAus(input, formular);
  const gilt = geltendeVorschlagsfelder(input, bindefristArt);
  const vorschlag = vorschlagswerte(input);
  const ausDatei: Record<FormularFeld, string | undefined> = {
    teilnahmefristKT: input.fristen?.teilnahmefristKT?.toString(),
    angebotsfristKT: input.fristen?.angebotsfristKT?.toString(),
    wartefristKT: input.fristen?.wartefristKT?.toString(),
    bindefristTage: input.fristen?.bindefrist?.tage?.toString(),
  };
  const gekennzeichnet: readonly string[] = formular?.eigeneEingaben ?? [];
  const werte = { ...vorschlag };
  const eigeneEingaben: FormularFeld[] = [];
  for (const feld of FORMULAR_FELDER) {
    if (!gilt[feld]) continue;
    werte[feld] = ausDatei[feld] ?? '';
    // In älteren Dateien kennzeichnet die Abweichung vom Vorschlag eine eigene Eingabe.
    if (werte[feld] !== vorschlag[feld] || gekennzeichnet.includes(feld)) eigeneEingaben.push(feld);
  }
  return { bindefristArt, werte, eigeneEingaben };
}

export function formularAngaben(
  plan: PlanAngaben,
  bindefristArt: BindefristArt,
  eigeneEingaben: Iterable<string>
): NonNullable<ProjektDatei['formular']> {
  const gilt = geltendeVorschlagsfelder(plan, bindefristArt);
  const eigene = new Set(eigeneEingaben);
  return {
    eigeneEingaben: FORMULAR_FELDER.filter((feld) => gilt[feld] && eigene.has(feld)),
    bindefristArt,
  };
}
