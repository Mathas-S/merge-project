import { merge } from "../src/merge";

describe("merge function", () => {

  test("normal case", () => {
    const c1 = [1,4,7];
    const c2 = [10,8,5];
    const c3 = [2,3,9];

    expect(merge(c1, c2, c3))
      .toEqual([1,2,3,4,5,7,8,9,10]);
  });

  test("empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("duplicate values", () => {
    expect(merge([1,2], [5,3], [2,4]))
      .toEqual([1,2,2,3,4,5]);
  });

});