// km to ms
const kmh=72;
const ms =kmh/3.6;
console.log(ms);
//or
let speed=72;
speed/=3.6;
console.log(speed);

//min to sek
const minutes=3;
const seconds=minutes * 60;
console.log(seconds);
//or
let time=3;
time*=60;
console.log(time);

//division
const input=11;
const divider=4;
console.log(input/divider);
//or
let dividend = 11;
let divisor = 4;
dividend /= divisor;
console.log(dividend);

//modulo%
const input2 = 11;
const divider2 = 4;
console.log(input2 % divider2);
//or
let remDividend = 11;
let remDivisor = 4;
remDividend %= remDivisor;
console.log(remDividend);

// 1. Area of a circle (P * r * r)
const radius = 2;
const circleArea = 3.14159 * radius * radius;
console.log(circleArea); // 12.56636

// 2. Negation
const number = 11;
const negatedNumber = -number;
console.log(negatedNumber); // -11

// 3. BMI calculation (weight / (height * height))
const weight = 70;
const height = 1.82;
const bmi = weight / (height * height);
console.log(bmi);

// 4. Hypotenuse of a right triangle ((a² + b²) ** 0.5)
const sideA = 3;
const sideB = 4;
const hypotenuse = (sideA ** 2 + sideB ** 2) ** 0.5;
console.log(hypotenuse);

// 5. Seconds to minutes and remaining seconds
const totalSeconds = 111;
const remainingSeconds = totalSeconds % 60;
const minute = (totalSeconds - remainingSeconds) / 60;
console.log(minute  + "min and " + remainingSeconds+ "sec" );
