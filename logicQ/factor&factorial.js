function printFactors(n) {
    console.log(`Factors of ${n} are:`);
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            console.log(i);
        }
    }
}

console.log(printFactors(12));
// Output: 1, 2, 3, 4, 6, 12



function factorial(n) {
    // let result = 1;
    // for (let i = 1; i <= n; i++) {
    //     result *= i;  
    // }
    // return result;
    
     let result = 1;
    let i =1
    while ( i <= n) {
        result *= i; 
        i++; 
    }
    return result;
}
console.log(factorial(5));  // Output: 120

function factorialRecursive(n) {
    if (n === 0 || n === 1) return 1;  // base case
    return n * factorialRecursive(n - 1);
}

console.log(factorialRecursive(5));  // Output: 120


