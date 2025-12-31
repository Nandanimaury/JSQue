(function (name) {
    console.log('hello'+ " "+ name);
    
    
})('Kaviti');


//Normal Function vs IIFE
// Normal function
function greet() {
  console.log("Hello");
}
greet(); // you must call it

// IIFE
(function() {
  console.log("Hello from IIFE");
})(); // runs instantly
