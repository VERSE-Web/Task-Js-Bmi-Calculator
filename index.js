const weight = 85; // kg
const height = 1.651; // meters

const heightSquared = height ** 2;
const bmi = weight / heightSquared;

if (bmi < 18.5) {
    console.log("Your BMI indicates you are underweight. Consider consulting a healthcare professional.");
} else if (bmi >= 18.5 && bmi < 24.9) {
    console.log("Your BMI is within the normal range. Keep up the good work!");
} else if (bmi >= 25 && bmi < 29.9) {
    console.log("Your BMI suggests you are overweight. Monitoring your diet and exercise may be beneficial.");
} else if (bmi >= 30 && bmi < 39.9) {
    console.log("Your BMI falls within the obesity range. It’s advisable to seek guidance from a healthcare provider.");
} else if (bmi >= 40 && bmi <= 50) {
    console.log("Your BMI indicates severe obesity. Please consult a healthcare professional for support.");
} else if (bmi >= 100) {
    console.log("Your BMI is extraordinarily high. Immediate medical attention is recommended.");
} else {
    console.log("Unable to determine BMI category. Please check your inputs.");
}

console.log(`Your BMI: ${bmi.toFixed(2)}`);
