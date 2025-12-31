//output 2+2 = 4 , 2*2 = 4,  [4 4]
let num = 22;
let sum = 0;
let product = 1;
    while (num > 0) {
       let digit = num % 10
       sum +=digit
       product *= digit;
        // num = (num/10)|0 // (if Math.floor na lagana hoto ye likh sakate hain)
        num = Math.floor(num/10)
    }
console.log(sum, product)

