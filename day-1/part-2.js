const { testInputArray } = require("./part-1-input");

function findThreeLeastCommon(idList) {
    const idCounts = new Map();

    for (let i = 0; i < idList.length; i++) {
        const value = idList[i];
        let currentCount = idCounts.get(value) || 0;
        idCounts.set(value, ++currentCount);
    }
    const sortedCountsAsc = Array.from(idCounts).sort((a, b) => a[1] - b[1]);
    const bottomThreeIDs = sortedCountsAsc.slice(0, 3).map((count) => count[0]);

    return bottomThreeIDs.reduce((acc, current) => acc * current, 1);
}

console.log(findThreeLeastCommon(testInputArray));