//Program
walk3Steps();

turnAround();
walk3Steps();

turnLeft();
walk3Steps();

turnLeft();
moveForward();

turnAround();
moveForward();

// Functions
function moveForward(){
  console.log("Move Forward");
}
function turnRight(){
  console.log("Turn Right");
}
function walk3Steps(){
  moveForward();
  moveForward();
  moveForward();
}
function turnAround(){
  turnRight();
  turnRight();
}
function turnLeft(){
  turnAround();
  turnRight();
}
