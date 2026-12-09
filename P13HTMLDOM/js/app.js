//linked text id
const text= document.getElementById('text');
text.innerHTML='Nataliia';
text.style.color= 'purple';
//linked button id
const button0= document.getElementById('button0');
//variable
let score=999000
const textInput = document.getElementById("textInput");
const warning=document.getElementById('warning');
// Increase by
function increaseBy(inputNumber){
  score = score + inputNumber;
}
// Update score
function updateScore() {
  text.innerHTML = score;
}
// Reaction on the click
button0.addEventListener('click', function(){
  increaseBy(1);
  updateScore();
});
  // Reaction on the input number, warning
textInput.addEventListener("focusout", () => {
    console.log(checkInput(textInput.value));
    if(!checkInput(textInput.value)){
      warning.innerText = 'Invalid number!';
    } else{
      warning.innerText = 'Correct!';
    }
});
//Length check
function checkInput(personnumer) {
  return personnumer.length === 10 || personnumer.length === 12;
}
