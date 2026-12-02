const { rainbowColors, getDistanceBetweenColors, calculateRobotDistance } = require("./silver.js");

// other test inputs: 
// rybryb (should give "yybbyy" and distance 32)
// vrvbvg (should give "rvvvbg" and distance 33)
// groovyyoyo (should give distance 55)

//const testInput = "groovyyoyo";
const testInput = "robvbvoovbrbrrgbovgbgorgobobgogobbbrrboovrrorrrrrbgrgorbrvororbroobbbooovogrbogbrbbgrborovvooooboorbbbrbbbrbvbvobbbbbbrroogrobvvrbbbrogrbvrborrvvrobbbgbgbororrrvorrvbbbobbrvvogboroobborroogrbbbogoborborbrvrbovboovbvoobobgvbvgrobbrrborrvooovgbrrvobbbooobrrovovvbrovovrrboooroobrrbboboogogvroorborvbrorovrboooroborvrvrobbboobvooovbborvrovbooobbvoobbrobrvvovrbgrobrbrobobrbvorvrogbgvovbbgvroogbogbvrobvooggbooooooororggrbrbbrovvobvogobgoororogbrobboobrgrgoobrrorrorogbrrrvrbrbrrrrrvrrbvorborgrrrrorbvbbrbogovboooooggbooorbogrorobrgvrroogororororgggrbovoggoogbbobbgvrbobgrbvorgbrvogggrorrogrrvogorvrovogoobvobvbvvbbvgbogoobbbobgbrrobrbvboboobbvvbrgrgboorggbroovvgbbbrobovbgboobgrbrbrovrbgoobrbbgooborgbobrrvbrgvboobrorgooroovrobbrbobbobbvoobobbobgbvoobobborogrbgoooobbbbbgobborggrvboorrvvvoobovgrobvbrbobvvgobbvobvrvbbrrgboogvboobbobvbogvrobobogrgborobbbbrobrbbboogrbrgobrorbgbvvgobrrorbobbgbvogoborbvgvvbbbvorgrrorborobboborbbboorvoovvbrbgbrobrrobrogvvoorroboobrrbrrgrgvvrrvbvroroobbrorboogrrgorvboobrvgbobbvbgvvbrvoooboovr";

// i gave up with commenting the code at this point
function optimizeRobotDistance(input) {

    let colorsOrderedCounter = 0;               // could not think of a better name for this un
    const colorsToOrder = input.length;         // for readability

    let optimizedInputPointer = 0;
    let distance = 0;
    let inputArray = input.split("");
    let optimizedInput = "";

    while (colorsOrderedCounter < colorsToOrder) {

        // calc the scores for each of these colours for the current pointer
        const distanceScores = inputArray.map((color) => {
            const score = color ? getDistanceBetweenColors(optimizedInputPointer, rainbowColors.findIndex(c => c === color)) : -1;
            return score;
        });

        const maxScore = rainbowColors.length; // 6
        let bestScore = 0;
        let bestScoreIndex = -1;
        let bestScoreColor = undefined;

        for (let j=maxScore; j >= 0; j--) {
            // try and find the max score in the scored array, if found, save the result
            // else find the next best one
            let colorWithNScore = inputArray.find((color, index) => distanceScores[index] === j);
            if (colorWithNScore) {
                const indexOfColor = inputArray.findIndex((color, index) => colorWithNScore === color);
                bestScore = j;
                bestScoreIndex = indexOfColor;
                bestScoreColor = colorWithNScore;
                break;
            }
        }

        distance += bestScore;

        // yoink this color out of the raw input array and add it to the optimized input
        optimizedInput += bestScoreColor;
        optimizedInputPointer = rainbowColors.findIndex(c => c === bestScoreColor);
        inputArray[bestScoreIndex] = undefined;

        // bump the while
        colorsOrderedCounter++;
       
    }

    return { optimizedInput, distance };
};


const { optimizedInput, distance } = optimizeRobotDistance(testInput);
console.log(`input: ${testInput}`);
console.log(`optimized input: ${optimizedInput}, distance: ${distance}`);
