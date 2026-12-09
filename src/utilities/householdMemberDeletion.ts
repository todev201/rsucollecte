export const deleteHouseholdMemberRecords = (
  realm: any,
  householdId: string,
  memberOrder: string
) => {
  const query = "numeroMenage == $0 AND numeroOrdre == $1";
  const part1 = realm
    .objects("section3_1")
    .filtered(query, householdId, memberOrder);
  const part2 = realm
    .objects("section3_2")
    .filtered(query, householdId, memberOrder);
  const deletedCount = part1.length + part2.length;

  if (deletedCount > 0) {
    realm.write(() => {
      if (part1.length > 0) realm.delete(part1);
      if (part2.length > 0) realm.delete(part2);
    });
  }

  return deletedCount;
};
