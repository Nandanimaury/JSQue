// let i = 1;
// let sum = 0;
// while(i <= 50){
//     sum = sum + i;
//     i++;
// }
// console.log("the num of sum:" +sum);

// let name1 = "John";
// let name2 = name1;
// name2 = "Doe";
// console.log(name1); // ?




// let obj1 = { val: 10 };
// let obj2 = obj1;
// obj2.val = 20;
// console.log(obj1.val);

// let arr = [1,5, 6, 8];  
// let n = 8;  // Range from 1 to n

// // Create an array to track numbers
// let present = [];
// for (let i = 0; i < arr.length; i++) {
//     present[arr[i]] = true;  // Mark existing numbers
// }

// // Find missing numbers
// let missing = [];
// for (let i = 1; i <= n; i++) {
//     if (!present[i]) {
//         missing.push(i);  // Store missing numbers
//     }
// }

// // Print missing numbers
// console.log(missing);  // Output: [3, 4, 6]


let sequenc = [1, 2, 4, 5];  // Given sequence
let completeSequence = [];  // To store the correct sequence

for (let i = 1; i <= 6; i++) {  // Assuming the sequence should be from 1 to 6
    completeSequence.push(i);
}

console.log("Correct Sequenc:", completeSequence);

let sequence = [1, 2, 4, 5];  

for (let i = 1; i <= sequence.length; i++) {  
    let found = false;
    
    // Check if 'i' is in the given sequence
    for (let j = 0; j < sequence.length; j++) {  
        if (sequence[j] === i) {  
            found = true;  
            break;  
        }  
    }  

    // If 'i' is missing, print it
    if (!found) {  
        console.log(i);  // Output: 3
    }  
}


let sequen = [1, 2, 5];  

for (let i = 1; i <= 5; i++) {  
    let isPresent = false;

    // Manually checking if 'i' exists in the sequence
    for (let j = 0; j < sequen.length; j++) {  
        if (sequen[j] === i) {  
            isPresent = true;  
            break;  
        }  
    }  

    // Printing the missing number
    if (isPresent === false) {  
        console.log(i);  // Output: 3
    }  
}


