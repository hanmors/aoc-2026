const { testInputArray } = require("./part-1-input");

function findThreeMostCommon(idList) {
    const idCounts = new Map();

    for (let i = 0; i < idList.length; i++) {
        const value = idList[i];
        let currentCount = idCounts.get(value) || 0;
        idCounts.set(value, ++currentCount);
    }
    const sortedCountsDesc = Array.from(idCounts).sort((a, b) => b[1] - a[1]);
    const topThreeIDs = sortedCountsDesc.slice(0, 3).map((count) => count[0]);

    return topThreeIDs.reduce((acc, current) => acc * current, 1);
}

console.log(findThreeMostCommon(testInputArray));