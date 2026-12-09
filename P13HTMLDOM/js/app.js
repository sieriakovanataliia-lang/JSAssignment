//linked  id
const text= document.getElementById('text');
const button0= document.getElementById('button0');
const button1= document.getElementById('button1');
const textInput = document.getElementById("textInput");
const warning=document.getElementById('warning');

//Variables
let score=999000
let entires=[];

// Styling
text.innerHTML='Nataliia';
text.style.color= 'purple';

// Functions
function increaseBy(inputNumber){
  score = score + inputNumber;// Increase by
}
function updateScore() {
  text.innerHTML = score;// Update score
}
function checkInput(personnumer) {
  return personnumer.length === 10 || personnumer.length === 12;//Length check
};

function storeInput(){
  entires.push(textInput.value);//store value
}
function showInput(){
  entires.forEach((entry) => {
    console.log(entry);
  })
}
// Reaction on the button click
button0.addEventListener('click', function(){
  increaseBy(1);
  updateScore();
});
button1.addEventListener('click', function(){
storeInput();
showInput();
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
