// Refer to Task 7 in your Instructions to complete this task

let buzzWords = [
    "Fizz",
    "Buzz",
    "Woof",
    "Bark",
    "Awoo",
    "Bang"
  ];
  
const prompt = require("prompt-sync")();
const lim = prompt("Ingresa el número de líneas a imprimir: ");
const numeros = [];

for (let i = 1; i <= lim; i++) {
  let str = "";
  if (i % 3 === 0 ){
    str+=buzzWords[0];
  }
  if (i % 5 === 0) {
    str+=buzzWords[1];
  }
  if (i % 7 === 0) {
    str+=buzzWords[2];
  }
  if (i % 11 === 0) {
    str+=buzzWords[3];
  }
  if (i % 13 === 0) {
    str+=buzzWords[4];
  }
  if (i % 17 === 0) {
    str+=buzzWords[5];
  }
  numeros.push(str !== "" ? str : i);
}

console.log(numeros);