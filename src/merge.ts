export function merge(
    collection1: number[],
    collection2: number[],
    collection3: number[]
): number[] {

    const result: number[] = [];

    let i = 0;
    let j = 0;
    let k = collection3.length - 1;

    while (
        i < collection1.length ||
        j < collection2.length ||
        k >= 0
    ) {

        let candidate = Number.POSITIVE_INFINITY;

        if (i < collection1.length)
            candidate = Math.min(candidate, collection1[i]);

        if (j < collection2.length)
            candidate = Math.min(candidate, collection2[j]);

        if (k >= 0)
            candidate = Math.min(candidate, collection3[k]);

        if (i < collection1.length && collection1[i] === candidate) {
            result.push(collection1[i++]);
        } else if (j < collection2.length && collection2[j] === candidate) {
            result.push(collection2[j++]);
        } else {
            result.push(collection3[k--]);
        }
    }

    return result;
}