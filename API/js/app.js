// Method 1
async function getCatFact() {
  let response = await fetch("https://catfact.ninja/fact");
  let data = await response.json();
  console.log(data.fact);
}
getCatFact();

// Method 2
async function getCatFact2() {
  await fetch("https://catfact.ninja/fact")
    .then(res => res.json())
    .then(data => console.log(data.fact));
}
getCatFact2();


// Method 3
fetch("https://catfact.ninja/fact")
  .then(res => res.json())
  .then(data => console.log(data.fact));

let myName = "Nataliia";
let endpointURL='https://hooks.zapier.com/hooks/catch/8338993/ujs9jj9/';
fetch(endpointURL,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: myName,
      score: 100,
    })
  })
  .then(response => response.text())
  .then(data => console.log(data));

async function getScoreBoard() {
  let response = await fetch("https://script.google.com/macros/s/AKfycbys5aEPMvNCutyhNYYCcQcCjzsi2UtqNspmKyCH-AicJxJbCJMrAoT0LUaYaXhTWA8n/exec");
  let data = await response.json();
  console.log(data);
}
getScoreBoard();
