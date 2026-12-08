// 1 number as a parameter and multiplies it by itself and returns the result. Input 4. Output 16.
function multiplyNumbers(numberToMultiply) {
  return numberToMultiply * numberToMultiply;
}
console.log(multiplyNumbers(10));

//2 numbers as a parameter s and averages them and returns the result. Input 2.6. Output 4
function avarage(firstNumber, secondNumber ) {
  return (firstNumber + secondNumber)/2;
}
console.log(avarage(2,6));

// 2 strings as parameters and returns a welcoming result
function welcome(firstName, lastName) {
  return "Welcome " + firstName + " " + lastName + "!";
}
console.log(welcome("Ben", "Ting"));
