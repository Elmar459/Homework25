function checkValue(val) {
  if (val) {
    console.log(`Has value: ${val}`);
  } else {
    console.log("No value");
  }
}



checkValue(0);         // No value
checkValue("hello");   // Has value: hello
checkValue("");        // No value
checkValue(null);      // No value
checkValue(42);        // Has value: 42
checkValue(undefined); // No value
checkValue("0");       // Has value: 0
checkValue([]);        // Has value: