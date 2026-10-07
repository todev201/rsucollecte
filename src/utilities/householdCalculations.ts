import type {ValidHouseholdMember} from './householdMembers';

const numericValue = (value: unknown) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const sumNumericValues = (values: unknown[]) =>
  values.reduce<number>((total, value) => total + numericValue(value), 0);

export const computeWaterAccess = (source: unknown) => {
  const code = Number(String(source ?? '').split('#')[0]);
  if ([1, 2, 3].includes(code)) return '2#Non';
  if ([4, 5, 6, 7].includes(code)) return '1#Oui';
  return '';
};

export const computeAnimalTotal = (animals: {
  camelins: unknown;
  bovins: unknown;
  caprins: unknown;
  ovins: unknown;
  equins: unknown;
  asins: unknown;
  porcins: unknown;
  volailles: unknown;
  autres: unknown;
}) => sumNumericValues(Object.values(animals));

export const computeProductiveAssetsTotal = (assets: unknown[]) =>
  sumNumericValues(assets);

export const computeNonProductiveAssetsTotal = (assets: unknown[]) =>
  sumNumericValues(assets);

export const computeDemographicAggregates = (members: ValidHouseholdMember[]) => ({
  under5: members.filter(member => member.age < 5).length,
  age5To14: members.filter(member => member.age >= 5 && member.age < 15).length,
  age15To17: members.filter(member => member.age >= 15 && member.age < 18).length,
  age18Plus: members.filter(member => member.age >= 18).length,
  age0To14: members.filter(member => member.age <= 14).length,
  total: members.length,
  working: members.filter(member =>
    ['1#Oui-salarié', '1#Oui-non salarié', '2#Oui-non salarié'].includes(
      member.partie2.travail,
    ),
  ).length,
});

const parseLocalDateTime = (date: unknown, time: unknown) => {
  const dateMatch = String(date ?? '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const timeMatch = String(time ?? '').match(/^(\d{2}):(\d{2})(?::\d{2})?$/);
  if (!dateMatch || !timeMatch) return null;
  const value = new Date(
    Number(dateMatch[1]),
    Number(dateMatch[2]) - 1,
    Number(dateMatch[3]),
    Number(timeMatch[1]),
    Number(timeMatch[2]),
    0,
    0,
  );
  return Number.isNaN(value.getTime()) ? null : value;
};

export const computeCollectionDuration = (
  startDate: unknown,
  startTime: unknown,
  endDate: unknown,
  endTime: unknown,
) => {
  const start = parseLocalDateTime(startDate, startTime);
  const end = parseLocalDateTime(endDate, endTime);
  if (!start || !end) return '';
  const totalMinutes = Math.max(0, Math.floor((end.getTime() - start.getTime()) / 60000));
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  return `${days}j ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}min`;
};
