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

// no parameters and returns a random number from 0 to 2
function randomNumber(num) {
  if (num === 0){ return 'A';
}
else if (num===1){return 'B';
}
else if (num===2){return 'C';
}
else {return 'unknown'}
}
console.log(randomNumber(0));
console.log(randomNumber(1));
console.log(randomNumber(2));

//2 numbers as parameters compares them. Equal numbers, 1st is greater, 2d is greater
function comparison(num1, num2) {
  if (num1 === num2) {return'Numbers are equal!'}
  else if (num1 > num2) {return'First number is greater!'}
  else {return'Second number is greater!'}
}
console.log(comparison(0,0));
