import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  let pronoun = ['the', 'our'];
  let adj = ['great', 'big'];
  let noun = ['jogger', 'racoon'];
  let arr = []
  
  for (let i = 0; i < pronoun.length; i++) {    
    for (let j = 0; j < adj.length; j++) {        
        for (let k = 0; k < noun.length; k++) {
            arr.push(`${pronoun[i]}${adj[j]}${noun[k]}.com`)
        }
    }
}

let domain1 = arr[0]
let domain2 = arr[1]
let domain3 = arr[2]
let domain4 = arr[3]
let domain5 = arr[4]
let domain6 = arr[5]
let domain7 = arr[6]
let domain8 = arr[7]

console.log(domain1);

document.getElementById('dom1').innerHTML = domain1
document.getElementById('dom2').innerHTML = domain2
document.getElementById('dom3').innerHTML = domain3
document.getElementById('dom4').innerHTML = domain4
document.getElementById('dom5').innerHTML = domain5
document.getElementById('dom6').innerHTML = domain6
document.getElementById('dom7').innerHTML = domain7
document.getElementById('dom8').innerHTML = domain8
};
