//sum of all numbers
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i; 
}

console.log("The sum of numbers from 1 to 100 is:", sum);
//sum of sum num
function sumOfOddNumbers(n) {
    let sum = 0;
    for (let i = 1; i <= n; i += 2) { 
      sum += i;
    }
    return sum;
  }
  
  
  console.log(sumOfOddNumbers(100)); 
  console.log(sumOfOddNumbers(15)); 
  
///replace Word 
function replaceVowels(str, replacement) {
    // Use a regular expression to match vowels (case insensitive)
    return str.replace(/[aeiou]/gi, replacement);
}
 // Test cases
console.log(replaceVowels("the aardvark", "#")); // "th# ##rdv#rk"
console.log(replaceVowels("minnie mouse", "?")); // "m?nn?? m??s?"
console.log(replaceVowels("shakespeare", "*")); // "sh*k*sp**r*"
  
////
function boxseq(step){
    let total = 0;
    for(let i = 0; i <=step; i++){
    if(i%2 ==0){
          total -= 1;
    }
    else if (i % 2 !== 0){
         total += 3;
    }
    return 0;
   }
   
        
    
}
console.log(boxseq(5));
console.log(boxseq(7));
console.log(boxseq(8));
console.log(boxseq(0));
///

// function printNameMultipleTimes(number, name) {
//     // Only change code below this line
//     let result = "";
//     let i = 0;
    
//     while (i < number) { 
//       if (result === "") {
//         result = ` "${name}"`; 
//       } else {
//         result = result +  ` "${name}"`; 
//       }
//       i++; 
//     }
    
//     return "[" + result + "]"; 
// }
  
//   console.log(printNameMultipleTimes(2, "Bedanti")); 
//print even index and even elem
function evenIndex(arr){
    for(let i = 0; i<arr.length; i ++){
        if(i%2==0 && arr[i] % 2 ==! 0){
            return false;
        }
        if(i % 2 ==! 0 && arr[i] % 2 == 0){
            return false;
        }
    }
    return true;
}
console.log(evenIndex([1,4,6,2,7,3,8]));
console.log(evenIndex([0,1,6,3,8,3,4]));
console.log(evenIndex([1,5,6,5,7,9,8]));

  
   