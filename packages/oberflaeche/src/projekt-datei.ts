import { erstelleProjektDatei, parseProjektDatei, type ProjektDatei, type ScheduleInput } from '@baremos/fristenrechner-kern';
import { pruefeProjektGroesse, type AusgabeDatei, type ExportZeit } from './plattform';

export function safeFilename(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'vergabe-terminplan';
}

export const EXPORT_UNGUELTIG = 'Projekt nicht exportiert: Bitte fehlende oder ungültige Eingaben korrigieren.';

export class UngueltigeProjekteingabe extends Error {}

export function projektJson(input: ScheduleInput, zeit: ExportZeit, formular?: ProjektDatei['formular'], einzug?: number): string {
  const json = JSON.stringify(erstelleProjektDatei(input, zeit.zeitpunkt, formular), null, einzug);
  pruefeProjektGroesse(json);
  if (!parseProjektDatei(json).ok) throw new UngueltigeProjekteingabe(EXPORT_UNGUELTIG);
  return json;
}

export function projektAlsDatei(input: ScheduleInput, zeit: ExportZeit, formular?: ProjektDatei['formular']): AusgabeDatei {
  const name = safeFilename(input.projekt?.projektname || input.projekt?.vergabenummer || 'vergabe-terminplan');
  const json = projektJson(input, zeit, formular, 2);
  return {
    name: `${name}.json`, mime: 'application/json;charset=utf-8',
    bytes: new TextEncoder().encode(json),
  };
}
