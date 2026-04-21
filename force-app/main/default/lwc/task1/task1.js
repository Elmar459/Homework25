console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");

setTimeout(() => {
  console.log("D");
}, 100);

console.log("E");

// My prediction is: A, C, E, B, D


// Edited prediction for: A, B, C, D, E
console.log("A");

setTimeout(() => {
  console.log("D");
}, 0);

console.log("B");

setTimeout(() => {
  console.log("E");
}, 100);

console.log("C");