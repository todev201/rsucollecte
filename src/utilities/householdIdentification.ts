import CryptoJS from 'crypto-js';

const asDocumentaryPart = (value: unknown): string =>
  String(value ?? '').trim();

export function generateLocalConcessionId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const randomPart = CryptoJS.lib.WordArray.random(16)
    .toString(CryptoJS.enc.Hex)
    .toUpperCase();
  return `CONCESSION-${timestamp}-${randomPart}`;
}

export function nextDocumentaryNumber(values: unknown[]): number {
  const used = values
    .map(value => Number(value))
    .filter(value => Number.isInteger(value) && value > 0);
  return used.length === 0 ? 1 : Math.max(...used) + 1;
}

export function buildHouseholdRegistrationNumber(parts: {
  codeRegion: unknown;
  codeProvince: unknown;
  codeCommune: unknown;
  numeroZdc: unknown;
  numeroConcession: unknown;
  numeroMenage: unknown;
}): string {
  const orderedParts = [
    parts.codeRegion,
    parts.codeProvince,
    parts.codeCommune,
    parts.numeroZdc,
    parts.numeroConcession,
    parts.numeroMenage,
  ].map(asDocumentaryPart);

  if (orderedParts.some(part => !/^\d+$/.test(part))) {
    return '';
  }
  return orderedParts.join('');
}

export const selectedCode = (value: unknown): string =>
  asDocumentaryPart(value).split('#')[0];

export function isValidGpsCapture(
  longitude: unknown,
  latitude: unknown,
  precision: unknown,
): boolean {
  const rawLongitude = asDocumentaryPart(longitude).replace(',', '.');
  const rawLatitude = asDocumentaryPart(latitude).replace(',', '.');
  const rawPrecision = asDocumentaryPart(precision).replace(',', '.');
  if (!rawLongitude || !rawLatitude || !rawPrecision) return false;

  const parsedLongitude = Number(rawLongitude);
  const parsedLatitude = Number(rawLatitude);
  const parsedPrecision = Number(rawPrecision);
  return Number.isFinite(parsedLongitude) &&
    parsedLongitude >= -180 && parsedLongitude <= 180 &&
    Number.isFinite(parsedLatitude) &&
    parsedLatitude >= -90 && parsedLatitude <= 90 &&
    Number.isFinite(parsedPrecision) && parsedPrecision >= 0;
}

export function resolveZoneAssignment(
  selected: Record<string, any> | null | undefined,
  assignments: Array<Record<string, any>>,
): Record<string, any> | null {
  if (!selected) return null;
  if (asDocumentaryPart(selected.idZdc)) return selected;

  const codeLocalite = asDocumentaryPart(selected.codeLocalite);
  const numeroZdc = asDocumentaryPart(selected.numeroZdc);
  const numeroZc = asDocumentaryPart(selected.numeroZc);
  if (!codeLocalite || !numeroZdc) return null;

  const matches = assignments.filter(assignment =>
    asDocumentaryPart(assignment.idZdc) &&
    asDocumentaryPart(assignment.codeLocalite) === codeLocalite &&
    asDocumentaryPart(assignment.numeroZdc) === numeroZdc &&
    (!numeroZc || asDocumentaryPart(assignment.numeroZc) === numeroZc),
  );
  return matches.length === 1 ? matches[0] : null;
}

export const hasUsableZoneAssignments = (
  assignments: Array<Record<string, any>>,
): boolean => assignments.some(assignment =>
  Boolean(asDocumentaryPart(assignment.idZdc)),
);

