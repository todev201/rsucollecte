import { deleteHouseholdMemberRecords } from "../householdMemberDeletion";

describe("deleteHouseholdMemberRecords", () => {
  it("deletes both member sections atomically for the selected household and order", () => {
    const part1 = [{ id: "p1" }];
    const part2 = [{ id: "p2" }];
    const filtered = jest.fn(
      (query: string, householdId: string, order: string) => {
        expect(query).toBe("numeroMenage == $0 AND numeroOrdre == $1");
        expect(householdId).toBe("HOUSE-1");
        expect(order).toBe("2");
        return query && part1;
      }
    );
    const objects = jest
      .fn()
      .mockReturnValueOnce({ filtered })
      .mockReturnValueOnce({ filtered: () => part2 });
    const realm = {
      objects,
      write: jest.fn((callback: () => void) => callback()),
      delete: jest.fn(),
    };

    expect(deleteHouseholdMemberRecords(realm, "HOUSE-1", "2")).toBe(2);
    expect(realm.write).toHaveBeenCalledTimes(1);
    expect(realm.delete).toHaveBeenNthCalledWith(1, part1);
    expect(realm.delete).toHaveBeenNthCalledWith(2, part2);
  });
});
