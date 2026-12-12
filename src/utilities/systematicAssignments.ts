export const SYSTEMATIC_PASSAGE = 'SYSTEMATIQUE';

export function isSystematicPassage(value: unknown): boolean {
  return String(value ?? '').trim().toUpperCase() === SYSTEMATIC_PASSAGE;
}

export function hasUsableLocalityAssignments(value: unknown): boolean {
  return Array.isArray(value) && value.some(item =>
    String(item?.codeLocalite ?? '').trim().length > 0,
  );
}

export function normalizeSystematicLocalities(value: unknown): any[] {
  if (!Array.isArray(value)) return [];

  return Array.from(
    new Map(
      value
        .filter(item => String(item?.codeLocalite ?? '').trim())
        .map(item => {
          const quota = Number.isInteger(item?.quota) ? item.quota : 0;
          const codeLocalite = String(item.codeLocalite).trim();
          return [codeLocalite, {
            codeLocalite,
            nomRegion: String(item.nomRegion ?? ''),
            nomProvince: String(item.nomProvince ?? ''),
            nomCommune: String(item.nomCommune ?? ''),
            nomLocalite: String(item.nomLocalite ?? item.libelleLocalite ?? ''),
            codeRegion: String(item.codeRegion ?? ''),
            codeProvince: String(item.codeProvince ?? ''),
            codeCommune: String(item.codeCommune ?? ''),
            libelleLocalite: String(item.libelleLocalite ?? item.nomLocalite ?? ''),
            quota,
            qouta: quota,
            zd: Boolean(item.zd),
            milieuResidence: String(item.milieuResidence ?? ''),
            idZdc: item.idZdc == null ? null : String(item.idZdc),
            numeroZdc: item.numeroZdc == null ? null : String(item.numeroZdc),
            nomZdc: item.nomZdc == null ? null : String(item.nomZdc),
            numeroZc: item.numeroZc == null ? null : String(item.numeroZc),
          }];
        }),
    ).values(),
  );
}
