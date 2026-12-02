

// other test inputs: 
// vbgyor (should get 30)
// roygbv (should get 11)
// vvvvvv (should get 35)

const testInput = "vbgyor";
//const testInput = "robvbvoovbrbrrgbovgbgorgobobgogobbbrrboovrrorrrrrbgrgorbrvororbroobbbooovogrbogbrbbgrborovvooooboorbbbrbbbrbvbvobbbbbbrroogrobvvrbbbrogrbvrborrvvrobbbgbgbororrrvorrvbbbobbrvvogboroobborroogrbbbogoborborbrvrbovboovbvoobobgvbvgrobbrrborrvooovgbrrvobbbooobrrovovvbrovovrrboooroobrrbboboogogvroorborvbrorovrboooroborvrvrobbboobvooovbborvrovbooobbvoobbrobrvvovrbgrobrbrobobrbvorvrogbgvovbbgvroogbogbvrobvooggbooooooororggrbrbbrovvobvogobgoororogbrobboobrgrgoobrrorrorogbrrrvrbrbrrrrrvrrbvorborgrrrrorbvbbrbogovboooooggbooorbogrorobrgvrroogororororgggrbovoggoogbbobbgvrbobgrbvorgbrvogggrorrogrrvogorvrovogoobvobvbvvbbvgbogoobbbobgbrrobrbvboboobbvvbrgrgboorggbroovvgbbbrobovbgboobgrbrbrovrbgoobrbbgooborgbobrrvbrgvboobrorgooroovrobbrbobbobbvoobobbobgbvoobobborogrbgoooobbbbbgobborggrvboorrvvvoobovgrobvbrbobvvgobbvobvrvbbrrgboogvboobbobvbogvrobobogrgborobbbbrobrbbboogrbrgobrorbgbvvgobrrorbobbgbvogoborbvgvvbbbvorgrrorborobboborbbboorvoovvbrbgbrobrrobrogvvoorroboobrrbrrgrgvvrrvbvroroobbrorboogrrgorvboobrvgbobbvbgvvbrvoooboovr";

function addNToArrayIndexCircularly(array, index, n) {
    const arrayLength = array.length;
    const newIndex = (index + n) % arrayLength;
    return newIndex;
}


function calculateRobotDistance(input) {

    const rainbowColors = ['r','o','y','g','b','v'];
    let colorPointer = 0;
    let distance = 0;


    for (let i=0; i < input.length; i++) {
        
        const nextColor = input[i];
        const nextColorIndex = rainbowColors.findIndex(c => c === nextColor);

        let numberOfStepsToTake = 0;

        if (nextColorIndex === colorPointer ) {
            // Next color is the same as the current one: one full hop
            numberOfStepsToTake = rainbowColors.length;
        } else if (nextColorIndex < colorPointer) { 
            /**
             *   If the next color is ordered before the current one:
             *   Need to move the pointer past the end of the array to reach the next color, so need to loop back
             *   e.g.:
             *          v [5] -> b [4] = (6 - 5) + 4 = 5 steps
             *          y [2] -> o [1] = (6 - 2) + 1 = 5 steps
             *          o [1] -> r [0] = (6 - 1) + 0 = 5 steps
             *          r [0] -> r [0] = (6 - 0) + 0 = 6 steps
             *          b [4] -> y [2] = (6 - 4) + 2 = 4 steps
             */
            numberOfStepsToTake = (rainbowColors.length - colorPointer) + nextColorIndex;
        } else {
            // Next color is ordered after the current one: subtract, init
            numberOfStepsToTake = nextColorIndex - colorPointer;
        }

        colorPointer = addNToArrayIndexCircularly(rainbowColors, colorPointer, numberOfStepsToTake);
        distance += numberOfStepsToTake;
    }

    return distance;
}

console.log(calculateRobotDistance(testInput));