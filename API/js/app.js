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
let endpointURL='https://webhook.site/5d50764b-8515-4b0e-9900-3848a385e44c';
fetch(endpointURL,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: myName,
    })
  })
  .then(response => response.text())
  .then(data => console.log(data));
