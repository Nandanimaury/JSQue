// 1. Arithmetic Operators
let a = 10, b = 3;
console.log("Arithmetic Operators:");
console.log("a + b =", a + b);
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);
console.log("a % b =", a % b);
console.log("a ** b =", a ** b);
console.log("a++ =", a++); // prints 10, then a becomes 11
console.log("++a =", ++a); // prints 12

// 2. Assignment Operators
let x = 5;
console.log("\nAssignment Operators:");
x += 2; console.log("x += 2:", x);
x -= 1; console.log("x -= 1:", x);
x *= 3; console.log("x *= 3:", x);
x /= 2; console.log("x /= 2:", x);
x %= 4; console.log("x %= 4:", x);
x **= 2; console.log("x **= 2:", x);

// 3. Comparison Operators
let c = 5, d = "5";
console.log("\nComparison Operators:");
console.log("c == d:", c == d);
console.log("c === d:", c === d);
console.log("c != d:", c != d);
console.log("c !== d:", c !== d);
console.log("c > 3:", c > 3);
console.log("c < 10:", c < 10);
console.log("c >= 5:", c >= 5);
console.log("c <= 4:", c <= 4);

// 4. Logical Operators
let p = true, q = false;
console.log("\nLogical Operators:");
console.log("p && q:", p && q);
console.log("p || q:", p || q);
console.log("!p:", !p);

// 5. Bitwise Operators
console.log("\nBitwise Operators:");
console.log("5 & 3 =", 5 & 3);
console.log("5 | 3 =", 5 | 3);
console.log("5 ^ 3 =", 5 ^ 3);
console.log("~5 =", ~5);
console.log("5 << 1 =", 5 << 1);
console.log("5 >> 1 =", 5 >> 1);

// 6. String Operators
console.log("\nString Operators:");
let str1 = "Hello", str2 = "World";
console.log("str1 + str2 =", str1 + " " + str2);

// 7. Unary Operators
console.log("\nUnary Operators:");
console.log("typeof 123:", typeof 123);
console.log("typeof 'abc':", typeof "abc");
console.log("!true:", !true);

// 8. Ternary Operator
console.log("\nTernary Operator:");
let age = 20;
console.log(age >= 18 ? "Adult" : "Minor");

// 9. Type Operators
console.log("\nType Operators:");
console.log("typeof 'hello':", typeof "hello");
console.log("[] instanceof Array:", [] instanceof Array);

// 10. Nullish Coalescing Operator
console.log("\nNullish Coalescing:");
let n = null;
console.log("n ?? 'default':", n ?? "default");

// 11. Optional Chaining
console.log("\nOptional Chaining:");
let user = {};
console.log("user?.name:", user?.name);

// 12. Spread and Rest Operators
console.log("\nSpread and Rest:");
let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5];
console.log("arr2:", arr2);

function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log("sum(1, 2, 3):", sum(1, 2, 3));

// 13. Comma Operator
console.log("\nComma Operator:");
let result = (1 + 2, 3 + 4);
console.log("result:", result);