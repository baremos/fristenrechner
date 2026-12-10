import { describe, expect, it } from 'vitest';
import type { BindefristArt, FormularFeld, Optionen, ScheduleInput, Verfahrensart, Vergabeordnung } from './api.js';
import { calculateSchedule, erstelleProjektDatei, parseProjektDatei, VERGABEORDNUNGEN, verfahrenFuer } from './api.js';
import {
  bindefristArtAus,
  formularAngaben,
  geltendeVorschlagsfelder,
  ladeVorschlagsfelder,
  vorschlagswerte,
  wartefristGeplant,
} from './formular.js';
import { BINDEFRIST_ARTEN, FORMULAR_FELDER } from './projekt.js';

function eingabe(
  vergabeordnung: Vergabeordnung,
  verfahrensart: Verfahrensart,
  optionen: Partial<Optionen> = {},
  fristen: NonNullable<ScheduleInput['fristen']> = {},
): ScheduleInput {
  return {
    vergabeordnung,
    verfahrensart,
    bundesland: 'BE',
    bekanntmachung: '2026-11-30',
    optionen: {
      elektronischeAbgabe: true,
      ortsbegehung: false,
      dringlichkeit: false,
      versandBieterinformation: 'elektronisch',
      teststellung: { aktiv: false, dauerAT: 5 },
      ...optionen,
    },
    fristen,
    interneFristen: { bewertungAT: 10, aufklaerungEntscheidungAT: 5, internerZuschlagAT: 3, teststellungAuswertungAT: 3 },
  };
}

const ORDNUNGEN = Object.keys(VERGABEORDNUNGEN) as Vergabeordnung[];
const PROFILE = ORDNUNGEN.flatMap((vo) => verfahrenFuer(vo).map((va) => [vo, va] as const));
const MIT_WARTEPFLICHT = PROFILE.filter(([vo]) => VERGABEORDNUNGEN[vo].wartepflicht);
const MIT_AUSNAHME = PROFILE.filter(([vo, va]) => VERGABEORDNUNGEN[vo].verfahren[va]?.wartepflichtAusnahme === true);
const zuschlag = (input: ScheduleInput): string | undefined =>
  calculateSchedule(input).meilensteine.find((m) => m.id === 'zuschlag')?.datum;

describe('Vorschlagsfelder des Formulars — welche Felder für einen Plan gelten', () => {
  it('kennt 27 Profile, 18 mit Wartepflicht und vier mit wählbarer Ausnahme', () => {
    expect(PROFILE).toHaveLength(27);
    expect(MIT_WARTEPFLICHT).toHaveLength(18);
    expect(MIT_AUSNAHME.map(([vo, va]) => `${vo}/${va}`)).toEqual([
      'vgv/verhandlung_ohne_tnw',
      'vob_a_eu/verhandlung_ohne_tnw',
      'sektvo/verhandlung_ohne_tnw',
      'vsvgv/verhandlung_ohne_tnw',
    ]);
  });

  it('Teilnahmefrist gilt genau in den Verfahren mit Teilnahmewettbewerb (so sperrt das Formular das Feld)', () => {
    for (const [vo, va] of PROFILE) {
      const mitTeilnahmewettbewerb = va === 'nicht_offen_mit_tnw' || va === 'verhandlung_mit_tnw';
      expect(geltendeVorschlagsfelder(eingabe(vo, va), 'tage').teilnahmefristKT, `${vo}/${va}`).toBe(mitTeilnahmewettbewerb);
      expect(vorschlagswerte(eingabe(vo, va)).teilnahmefristKT !== '', `${vo}/${va}`).toBe(mitTeilnahmewettbewerb);
    }
  });

  it('Wartefrist gilt bei Wartepflicht ohne gewählte Ausnahme — wie im Terminplan', () => {
    for (const [vo, va] of PROFILE) {
      for (const ausnahme of [false, true]) {
        const input = eingabe(vo, va, ausnahme ? { wartepflichtAusnahme: true } : {});
        const erwartet = VERGABEORDNUNGEN[vo].wartepflicht
          && !(ausnahme && MIT_AUSNAHME.some(([o, a]) => o === vo && a === va));
        expect(wartefristGeplant(input), `${vo}/${va}/${ausnahme}`).toBe(erwartet);
        expect(geltendeVorschlagsfelder(input, 'tage').wartefristKT).toBe(erwartet);
        const imPlan = calculateSchedule(input).meilensteine.some((m) => m.id === 'wartefrist_ende');
        expect(imPlan, `${vo}/${va}/${ausnahme}`).toBe(erwartet);
        expect(vorschlagswerte(input).wartefristKT).toBe(VERGABEORDNUNGEN[vo].wartepflicht ? '10' : '');
      }
    }
  });

  it('Angebotsfrist gilt immer, die Bindefrist-Dauer nur bei Festlegung als Dauer', () => {
    for (const [vo, va] of PROFILE) {
      expect(geltendeVorschlagsfelder(eingabe(vo, va), 'tage')).toMatchObject({ angebotsfristKT: true, bindefristTage: true });
      expect(geltendeVorschlagsfelder(eingabe(vo, va), 'termin')).toMatchObject({ angebotsfristKT: true, bindefristTage: false });
    }
  });
});

describe('Vorschlagsfelder des Formulars — Laden einer Projektdatei', () => {
  it('Altdatei ohne Formularangaben: eigene Eingabe ist, was vom Vorschlag abweicht (auch leer)', () => {
    const vorschlag = vorschlagswerte(eingabe('vgv', 'nicht_offen_mit_tnw'));
    expect(vorschlag).toEqual({ teilnahmefristKT: '30', angebotsfristKT: '25', wartefristKT: '10', bindefristTage: '60' });
    const gleich = ladeVorschlagsfelder(eingabe('vgv', 'nicht_offen_mit_tnw', {}, {
      teilnahmefristKT: 30, angebotsfristKT: 25, wartefristKT: 10, bindefrist: { tage: 60 },
    }));
    expect(gleich).toEqual({ bindefristArt: 'tage', werte: vorschlag, eigeneEingaben: [] });
    const abweichend = ladeVorschlagsfelder(eingabe('vgv', 'nicht_offen_mit_tnw', {}, {
      teilnahmefristKT: 35, angebotsfristKT: 25, bindefrist: { tage: 90 },
    }));
    expect(abweichend.werte).toEqual({ teilnahmefristKT: '35', angebotsfristKT: '25', wartefristKT: '', bindefristTage: '90' });
    expect(abweichend.eigeneEingaben).toEqual(['teilnahmefristKT', 'wartefristKT', 'bindefristTage']);
  });

  it('eine gekennzeichnete Bindefrist bleibt eigene Eingabe, auch wenn sie dem Vorschlag der Ordnung gleicht', () => {
    const datei = eingabe('vob_a_1', 'offen', {}, { angebotsfristKT: 10, bindefrist: { tage: 30 } });
    expect(vorschlagswerte(datei).bindefristTage).toBe('30');
    expect(ladeVorschlagsfelder(datei, { eigeneEingaben: ['bindefristTage'] }).eigeneEingaben).toContain('bindefristTage');
    expect(ladeVorschlagsfelder(datei, { eigeneEingaben: [] }).eigeneEingaben).not.toContain('bindefristTage');
    expect(ladeVorschlagsfelder(datei).eigeneEingaben).not.toContain('bindefristTage');
    const vgv = eingabe('vgv', 'offen', {}, { bindefrist: { tage: 30 } });
    expect(ladeVorschlagsfelder(vgv, { eigeneEingaben: [] }).eigeneEingaben).toContain('bindefristTage');
  });

  it('eine geleerte Wartefrist lädt in allen 18 Profilen mit Wartepflicht als leeres Feld, nicht als Vorschlag', () => {
    for (const [vo, va] of MIT_WARTEPFLICHT) {
      for (const formular of [{ eigeneEingaben: ['wartefristKT' as FormularFeld] }, { eigeneEingaben: [] }, undefined]) {
        const stand = ladeVorschlagsfelder(eingabe(vo, va), formular);
        expect(stand.werte.wartefristKT, `${vo}/${va}`).toBe('');
        expect(stand.eigeneEingaben, `${vo}/${va}`).toContain('wartefristKT');
      }
    }
    const leer = eingabe('vgv', 'offen', { versandBieterinformation: 'postalisch' });
    expect(zuschlag(leer)).toBe('2027-02-11');
    expect(zuschlag(leer)).toBe(zuschlag({ ...leer, fristen: { wartefristKT: 15 } }));
    expect(zuschlag({ ...leer, fristen: { wartefristKT: 10 } })).toBe('2027-02-08');
  });

  it('ein Plan mit gewählter Ausnahme zeigt den Vorschlag der Versandart ohne Kennzeichnung', () => {
    for (const [vo, va] of MIT_AUSNAHME) {
      for (const [versand, vorschlag] of [['elektronisch', '10'], ['postalisch', '15']] as const) {
        const input = eingabe(vo, va, { wartepflichtAusnahme: true, versandBieterinformation: versand });
        const stand = ladeVorschlagsfelder(input, { eigeneEingaben: ['wartefristKT'] });
        expect(stand.werte.wartefristKT, `${vo}/${versand}`).toBe(vorschlag);
        expect(stand.eigeneEingaben, `${vo}/${versand}`).not.toContain('wartefristKT');
        const mitWert = ladeVorschlagsfelder({ ...input, fristen: { wartefristKT: 20 } }, { eigeneEingaben: ['wartefristKT'] });
        expect(mitWert.werte.wartefristKT).toBe(vorschlag);
        expect(mitWert.eigeneEingaben).not.toContain('wartefristKT');
        expect(formularAngaben(input, 'tage', ['wartefristKT', 'angebotsfristKT']).eigeneEingaben).toEqual(['angebotsfristKT']);
      }
    }
    const uvgo = ladeVorschlagsfelder(eingabe('uvgo', 'offen', {}, { wartefristKT: 12 }), { eigeneEingaben: ['wartefristKT'] });
    expect(uvgo.werte.wartefristKT).toBe('');
    expect(uvgo.eigeneEingaben).not.toContain('wartefristKT');
  });

  it('fester Endtermin ohne Datum bleibt in allen sieben Ordnungen ein Plan ohne Bindefrist', () => {
    expect(ORDNUNGEN).toHaveLength(7);
    for (const vo of ORDNUNGEN) {
      const va = verfahrenFuer(vo)[0];
      const input = eingabe(vo, va);
      const stand = ladeVorschlagsfelder(input, { eigeneEingaben: [], bindefristArt: 'termin' });
      expect(stand.bindefristArt, vo).toBe('termin');
      expect(stand.werte.bindefristTage, vo).toBe(vo === 'vob_a_1' ? '30' : '60');
      expect(stand.eigeneEingaben, vo).not.toContain('bindefristTage');
      expect(formularAngaben(input, 'termin', ['bindefristTage'])).toEqual({ eigeneEingaben: [], bindefristArt: 'termin' });
      for (const formular of [undefined, {}, { eigeneEingaben: [] }]) {
        const alt = ladeVorschlagsfelder(input, formular);
        expect(alt.bindefristArt, vo).toBe('tage');
        expect(alt.werte.bindefristTage, vo).toBe('');
        expect(alt.eigeneEingaben, vo).toContain('bindefristTage');
      }
      const geleert = ladeVorschlagsfelder(input, { eigeneEingaben: ['bindefristTage'], bindefristArt: 'tage' });
      expect(geleert).toMatchObject({ bindefristArt: 'tage', werte: { bindefristTage: '' } });
      expect(geleert.eigeneEingaben).toContain('bindefristTage');
      expect(calculateSchedule(input).bindefrist, vo).toBeUndefined();
    }
  });

  it('Art der Bindefrist: Trägt der Plan eine Bindefrist, folgt die Art aus dem Wert', () => {
    expect(BINDEFRIST_ARTEN).toEqual(['tage', 'termin']);
    const mitTermin = eingabe('vgv', 'offen', {}, { bindefrist: { termin: '2027-03-31' } });
    const mitDauer = eingabe('vgv', 'offen', {}, { bindefrist: { tage: 45 } });
    for (const art of [undefined, ...BINDEFRIST_ARTEN]) {
      const formular = art === undefined ? undefined : { bindefristArt: art };
      expect(bindefristArtAus(mitTermin, formular)).toBe('termin');
      expect(bindefristArtAus(mitDauer, formular)).toBe('tage');
      expect(bindefristArtAus(eingabe('vgv', 'offen'), formular)).toBe(art ?? 'tage');
    }
    const dauer = ladeVorschlagsfelder(mitDauer, { bindefristArt: 'termin' });
    expect(dauer).toMatchObject({ bindefristArt: 'tage', werte: { bindefristTage: '45' } });
    expect(dauer.eigeneEingaben).toContain('bindefristTage');
    const termin = ladeVorschlagsfelder(mitTermin, { eigeneEingaben: ['bindefristTage'], bindefristArt: 'tage' });
    expect(termin).toMatchObject({ bindefristArt: 'termin', werte: { bindefristTage: '60' } });
    expect(termin.eigeneEingaben).not.toContain('bindefristTage');
  });

  it('Felder, die der Plan nicht verwendet, tragen ihren Vorschlag und keine Kennzeichnung', () => {
    const stand = ladeVorschlagsfelder(
      eingabe('vgv', 'offen', {}, { teilnahmefristKT: 40, angebotsfristKT: 30, wartefristKT: 10, bindefrist: { tage: 60 } }),
      { eigeneEingaben: ['teilnahmefristKT'] },
    );
    expect(stand.werte).toEqual({ teilnahmefristKT: '', angebotsfristKT: '30', wartefristKT: '10', bindefristTage: '60' });
    expect(stand.eigeneEingaben).toEqual([]);
  });

  it('Formularangaben: Kennzeichnung nur für geltende Felder, in fester Reihenfolge, unbekannte Namen entfallen', () => {
    const plan = eingabe('vgv', 'nicht_offen_mit_tnw');
    expect(formularAngaben(plan, 'tage', new Set(['bindefristTage', 'kunde', 'angebotsfristKT', 'teilnahmefristKT']))).toEqual({
      eigeneEingaben: ['teilnahmefristKT', 'angebotsfristKT', 'bindefristTage'],
      bindefristArt: 'tage',
    });
    expect(formularAngaben(eingabe('uvgo', 'offen'), 'termin', FORMULAR_FELDER)).toEqual({
      eigeneEingaben: ['angebotsfristKT'],
      bindefristArt: 'termin',
    });
  });

  it('Rundlauf über alle Profile: Speichern und Laden erhalten Werte, Kennzeichnung und Art der Bindefrist', () => {
    const ZUSTAENDE = ['vorschlag', 'vorschlag-eigen', 'wert', 'leer'] as const;
    type Zustand = (typeof ZUSTAENDE)[number];
    const abweichungen: string[] = [];
    let faelle = 0;
    for (const [vo, va] of PROFILE) {
      for (const versand of ['elektronisch', 'postalisch'] as const) {
        for (const ausnahme of [false, true]) {
          for (const art of BINDEFRIST_ARTEN) {
            const plan = eingabe(vo, va, {
              versandBieterinformation: versand,
              ...(ausnahme ? { wartepflichtAusnahme: true } : {}),
            });
            const gilt = geltendeVorschlagsfelder(plan, art);
            const vorschlag = vorschlagswerte(plan);
            for (let code = 0; code < ZUSTAENDE.length ** FORMULAR_FELDER.length; code += 1) {
              const zustand = {} as Record<FormularFeld, Zustand>;
              FORMULAR_FELDER.forEach((feld, i) => {
                zustand[feld] = ZUSTAENDE[Math.floor(code / ZUSTAENDE.length ** i) % ZUSTAENDE.length];
              });
              const feldwert = (feld: FormularFeld): string =>
                zustand[feld] === 'leer' ? '' : zustand[feld] === 'wert' ? '77' : vorschlag[feld];
              const eigene = FORMULAR_FELDER.filter((feld) => zustand[feld] !== 'vorschlag');
              const zahl = (feld: FormularFeld): number | undefined =>
                gilt[feld] && feldwert(feld) !== '' ? Number(feldwert(feld)) : undefined;
              const bindefristTage = zahl('bindefristTage');
              const input: ScheduleInput = {
                ...plan,
                fristen: {
                  angebotsfristKT: zahl('angebotsfristKT'),
                  teilnahmefristKT: zahl('teilnahmefristKT'),
                  wartefristKT: zahl('wartefristKT'),
                  ...(art === 'termin'
                    ? code % 2 === 0 ? { bindefrist: { termin: '2027-06-30' } } : {}
                    : bindefristTage !== undefined ? { bindefrist: { tage: bindefristTage } } : {}),
                },
              };
              const datei = parseProjektDatei(JSON.stringify(erstelleProjektDatei(
                input,
                '2026-11-28T10:00:00.000Z',
                formularAngaben(input, art, eigene),
              )));
              faelle += 1;
              const marke = (): string => `${vo}/${va}/${versand}/${ausnahme}/${art}/${JSON.stringify(zustand)}`;
              if (!datei.ok) {
                abweichungen.push(`${marke()}: Datei nicht lesbar`);
                continue;
              }
              const stand = ladeVorschlagsfelder(datei.datei.input, datei.datei.formular);
              if (stand.bindefristArt !== art) abweichungen.push(`${marke()}: Art ${stand.bindefristArt}`);
              for (const feld of FORMULAR_FELDER) {
                const wert = gilt[feld] ? feldwert(feld) : vorschlag[feld];
                const eigen = gilt[feld] && eigene.includes(feld);
                if (stand.werte[feld] !== wert || stand.eigeneEingaben.includes(feld) !== eigen) {
                  abweichungen.push(`${marke()} ${feld}: ${stand.werte[feld]}/${stand.eigeneEingaben.includes(feld)}`);
                }
              }
              const erneut = formularAngaben(datei.datei.input, stand.bindefristArt, stand.eigeneEingaben);
              if (JSON.stringify(erneut) !== JSON.stringify(datei.datei.formular)) abweichungen.push(`${marke()}: Formularangaben`);
            }
          }
        }
      }
    }
    expect(abweichungen.slice(0, 20)).toEqual([]);
    expect(faelle).toBe(27 * 2 * 2 * 2 * 256);
  }, 60_000);
});
