

// other test inputs: 
// vbgyor (should get 30)
// roygbv (should get 11)
// vvvvvv (should get 35)

const input = "robvbvoovbrbrrgbovgbgorgobobgogobbbrrboovrrorrrrrbgrgorbrvororbroobbbooovogrbogbrbbgrborovvooooboorbbbrbbbrbvbvobbbbbbrroogrobvvrbbbrogrbvrborrvvrobbbgbgbororrrvorrvbbbobbrvvogboroobborroogrbbbogoborborbrvrbovboovbvoobobgvbvgrobbrrborrvooovgbrrvobbbooobrrovovvbrovovrrboooroobrrbboboogogvroorborvbrorovrboooroborvrvrobbboobvooovbborvrovbooobbvoobbrobrvvovrbgrobrbrobobrbvorvrogbgvovbbgvroogbogbvrobvooggbooooooororggrbrbbrovvobvogobgoororogbrobboobrgrgoobrrorrorogbrrrvrbrbrrrrrvrrbvorborgrrrrorbvbbrbogovboooooggbooorbogrorobrgvrroogororororgggrbovoggoogbbobbgvrbobgrbvorgbrvogggrorrogrrvogorvrovogoobvobvbvvbbvgbogoobbbobgbrrobrbvboboobbvvbrgrgboorggbroovvgbbbrobovbgboobgrbrbrovrbgoobrbbgooborgbobrrvbrgvboobrorgooroovrobbrbobbobbvoobobbobgbvoobobborogrbgoooobbbbbgobborggrvboorrvvvoobovgrobvbrbobvvgobbvobvrvbbrrgboogvboobbobvbogvrobobogrgborobbbbrobrbbboogrbrgobrorbgbvvgobrrorbobbgbvogoborbvgvvbbbvorgrrorborobboborbbboorvoovvbrbgbrobrrobrogvvoorroboobrrbrrgrgvvrrvbvroroobbrorboogrrgorvboobrvgbobbvbgvvbrvoooboovr";

function addNToArrayIndexCircularly(array, index, n) {
    const arrayLength = array.length;
    const newIndex = (index + n) % arrayLength;
    return newIndex;
}


function calculateRobotDistance(input) {

    const rainbowColors = ['r','o','y','g','b','v'];
    let colorPointer = 0;
    let distanceCounter = 0;


    for (let i=0; i < input.length; i++) {
        
        const currentColor = input[i];
        const currentColorIndex = rainbowColors.findIndex(c => c === currentColor);

        let numberOfStepsBetween = 0;

        if (currentColorIndex == colorPointer ) {
            numberOfStepsBetween = rainbowColors.length;
        } else if (currentColorIndex < colorPointer) { 
            numberOfStepsBetween = (rainbowColors.length - colorPointer) + currentColorIndex;
        } else {
            numberOfStepsBetween = Math.abs(colorPointer - currentColorIndex);
        }

        let nextPointerPosition = addNToArrayIndexCircularly(rainbowColors, colorPointer, numberOfStepsBetween);

        colorPointer = nextPointerPosition;
        distanceCounter += numberOfStepsBetween;
    }

    return distanceCounter;
}

console.log(calculateRobotDistance(input));