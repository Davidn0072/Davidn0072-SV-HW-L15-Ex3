function customIndexOf(str, char) {

  if (typeof str !== "string") {
    throw new Error("FIRST PRM IS NOT STR");
  }

  if (typeof char !== "string" || char.length !== 1) {
    throw new Error("SEC PRM LEN MUST BE 1");
  }

  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      return i; 
    }
  }
  
  return -1;
}

console.log(customIndexOf("hello", "e")); // 1
console.log(customIndexOf("hello", "l")); // 2
console.log(customIndexOf("hello", "x")); // -1
try {
  console.log(customIndexOf("hello", "55e")); // 1
} catch (error) {
  console.error(error.message)    
}

try {
  console.log(customIndexOf(152, "55e")); // 1
} catch (error) {
  console.error(error.message)    
}



