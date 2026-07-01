import { merge } from "../src/merge";

describe("merge()", () => {

    test("example", () => {

        expect(
            merge(
                [1,4,7],
                [2,3,9],
                [10,8,6,5]
            )
        ).toEqual(
            [1,2,3,4,5,6,7,8,9,10]
        );

    });

    test("empty arrays", () => {

        expect(
            merge([],[],[])
        ).toEqual([]);

    });

    test("only collection1", () => {

        expect(
            merge([1,2,3],[],[])
        ).toEqual([1,2,3]);

    });

    test("only collection2", () => {

        expect(
            merge([], [2,4,6], [])
        ).toEqual([2,4,6]);

    });

    test("only collection3", () => {

        expect(
            merge([], [], [5,4,3,2,1])
        ).toEqual([1,2,3,4,5]);

    });

    test("duplicate values", () => {

        expect(
            merge(
                [1,2,5],
                [2,4],
                [6,5,2]
            )
        ).toEqual(
            [1,2,2,2,4,5,5,6]
        );

    });

    test("negative values", () => {

        expect(
            merge(
                [-5,-2],
                [-3,1],
                [5,4,0,-1]
            )
        ).toEqual(
            [-5,-3,-2,-1,0,1,4,5]
        );

    });

});