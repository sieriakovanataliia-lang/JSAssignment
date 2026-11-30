// Variables
const birthYear=2009
const currentYear=2026
const age= currentYear - birthYear;
console.log("Person is "+ age);
const maxChildAge=10;
const maxTeenagerAge=17
// Logic
let isChild= age <= maxChildAge && age >= 0;
let isTeenager=age <= maxTeenagerAge;
let isAdult= age > maxTeenagerAge;

console.log("is a Child: " +isChild);
console.log("is a Teenager: " +isTeenager);
console.log("is a Adult: " +isAdult );





let correctPassword=false;
if (correctPassword){ //scope starts
  console.log("correct!");
  console.log("welcome!");
} // Scope ends
console.log("check your password");

