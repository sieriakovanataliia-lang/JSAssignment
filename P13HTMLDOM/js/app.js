//linked text id
const text= document.getElementById('text');
text.innerHTML='Nataliia';
text.style.color= 'purple';
//linked button id
const button0= document.getElementById('button0');
//variable
let score=999000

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

