console.log(9 * "3");
//  result is 27 because of the * the 3 will be Integer, not a String

console.log(9 + "3");
// result is 93 because of the + the 9 will be String, not an Integer

console.log(false == "");
// true, because the "" is empty so it is false. So false = false is true


console.log(false == "0");
// true, because the "0" zero in it so it is false. So false = false is true

console.log("" == "0");
// false because string not an integer

console.log([0] == 0);
// true because we compare an integer with an integer


console.log(9 * "3" === 27); // true
console.log(9 + "3" === 93); // false (because "93" became a string)

console.log(false === "");   // false
console.log(false === "0");  // false
console.log("" === "0");     // false
console.log([0] === 0);      // false



function isEqual(a, b) {
  return a === b;
}

// tests
console.log(isEqual(5, 5));        // true
console.log(isEqual(5, "5"));      // false
console.log(isEqual(false, 0));    // false
console.log(isEqual("test", "test")); // true