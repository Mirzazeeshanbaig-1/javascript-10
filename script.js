// P1: Check Even or Odd
const checkEvenOdd = (num) => {
  console.log(num % 2 === 0 ? "Even" : "Odd");
};
   
checkEvenOdd(9);             // Even



// P2: Calculate Square
const square = (n) => n ** 2;

console.log(square(8));      // 56

// P3: Print Table of a Number
const printTable = (n) => {
  console.log(`Multiplication Table of ${n}`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
};

printTable(7);               // Table of 7

// P4: Find the Maximum of Two Numbers
const findMax = (a, b) => (a > b ? a : b);


console.log(findMax(12, 9)); // 12

// P5: Check if Number is Positive, Negative, or Zero
const checkNumber = (num) => {
  if (num > 0) return "Positive";
  if (num < 0) return "Negative";
  return "Zero";
};


console.log(checkNumber(-3)); // Negative







