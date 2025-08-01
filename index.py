weight = float(input("Input your weight (in kg): \n"))
height = float(input("Input your height (in meters): \n"))

def main():
    bmi = weight / (height ** 2)
    if bmi < 18.5:
        print("Your BMI indicates you are underweight. Consider consulting a healthcare professional.")
    elif 18.5 <= bmi < 24.9:
        print("Your BMI is within the normal range. Keep up the good work!")
    elif 25 <= bmi < 29.9:
        print("Your BMI suggests you are overweight. Monitoring your diet and exercise may be beneficial.")
    elif 30 <= bmi < 39.9:
        print("Your BMI falls within the obesity range. It’s advisable to seek guidance from a healthcare provider.")
    elif 40 <= bmi <= 50:
        print("Your BMI indicates severe obesity. Please consult a healthcare professional for support.")
    elif bmi >= 100:
        print("Your BMI is extraordinarily high. Immediate medical attention is recommended.")
    else:
        print("Unable to determine BMI category. Please check your inputs.")
    print(f"Your BMI: {bmi:.2f}")
    input("Press ENTER to exit.")

main()
