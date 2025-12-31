//This code print hello world
console.log("Artimetic Operators");
//Artimetic Operators
let a =3;
let b =2;
let c = a + b;
console.log("a = ", a, " & b = ", b);
console.log("a + b =", c); 
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);
console.log("a % b =", a % b);
console.log("a ** b =", a ** b);
//Unary Operrator
console.log("Unary op");
let n = 5;
let m = 4;
console.log("n = ", n, " & m = ", m); 
n ++
console.log("n = ", n,  );
n --
console.log("n = ", n,  );
console.log("++n = ", ++n,  );
console.log("n = ", n,  );
console.log("n++ = ", n++,  );
console.log("n = ", n,  );
console.log("--n = ", --n,  );
console.log("n = ", n,  );
console.log("n-- = ", n--,  );
console.log("n = ", n,  );
//Assignment Operators
console.log("Assignment Op");
let v = 5;
let u = 4;
console.log("v = ", v, " & u = ", u);
v += 2;
console.log("v += ",v );
v -= 2;
console.log("v -= ",v);
v *= 2;
console.log("v *= ",v);
v /= 2;
console.log("v /= ",v);
v %= 2;
console.log("v %= ",v);
v **= 2;
console.log("v **= ",v);
//Comparision Operators
console.log("Comparison Op");
let w = 6;//number
let x = 3;
console.log("w = ", w, " & x = ", x);
console.log("w == x", w == x);
console.log("w != x", w != x);
console.log("w === x", w === x);//"5"string number
console.log("w !== x", w !== x);
console.log("w > x", w > x);
console.log("w >= x", w >= x);
console.log("w < x", w < x);
console.log("w <= x", w <= x);
//logical perator AND
let y = 4;
let z = 3;
let cond1 = y < z;//
let cond2 = y === 4;//
console.log("cond1 && cond2 = ", cond1 && cond2);
//logical perator OR
let r = 4;
let s = 3;
let condi1 = r < s;//
let condi2 = s === 4;//
console.log("condi1 || condi2 = ", cond1 || cond2);
//logical not
 let j = 4;
 let k = 3;
 console.log("j = ", j, " & k = ", k);
 console.log("!(4<3) = ", !(j === 4));
//conditional statements
let mode = "light";
let color;
if (mode === "dark") { 
    color = "black";
}
if (mode === "light") { 
    color = "white";
}
console.log(color);
//age
let age =17;
if (age >= 18) {
    console.log("vote");
} else {
    console.log("not vote");
}
//odd or even
let num = 7;
if (num % 2 === 0) {
    console.log(num, "is even");
}else {
    console.log(num, "is odd")
}
// else if else
// let mode = "silver";
// let color;
// if (mode === "dark") {
// color = "black";
// } else if (mode === "blue"){
//     color = "blue";
// } else if (mode === "pink") {
//     color = "pink";
// } else  {
//     color = "white";
// } 
// console.log(color);
// if (mode === "dark") console.log(mode);
               