// Variables
let birthYear=2005
let favouriteNumber=21;
const currentYear=2026
const age= currentYear - birthYear;
console.log("Person is "+ age);

// Check child or teenager or adult
if (age<0){
  console.log("Havent been born!");
} else if (age<=10) {
  console.log("Child");
} else if (age<=17) {
  console.log("Teenager");
} else {
  console.log("Adult ");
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
  console.log(favouriteNumber + " is even");
}
else  {
  console.log(favouriteNumber + " is odd");
}
