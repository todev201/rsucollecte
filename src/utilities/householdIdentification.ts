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

