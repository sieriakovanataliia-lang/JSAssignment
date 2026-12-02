// Variables
let birthYear=1900
let favouriteNumber=21;
const currentYear=2026
const age= currentYear - birthYear;
let maxChildAge =10; // 0 till 10 - child
let maxTeenagerAge =17;// 11-17 - teenager
let superOld=100;
console.log("Person is "+ age);


// Check child / teenager / adult
if (age < 0){
  console.log("Not born yet!");
} else if (age <= maxChildAge) {
  console.log("Child");
} else if (age <= maxTeenagerAge) {
  console.log("Teenager");
} else if (age < superOld){// 18+ adult
  console.log("Adult ");
}
else  {
  console.log("It is time to leave!");
}
// Compare favourite number to age
if (favouriteNumber > age){
  console.log("The greater number is: " + favouriteNumber);
}
else if (age > favouriteNumber){
  console.log("The greater number is: " + age);
}
else  {
  console.log("Numbers are equal: " + favouriteNumber + " = " + age);
}
//Odd or even
if (favouriteNumber % 2 ===0){
  console.log("Favourite number "+ favouriteNumber + " is even");
}
else  {
  console.log("Favourite number "+ favouriteNumber + " is odd");
}
