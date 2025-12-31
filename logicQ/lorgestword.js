// let str = "JavaScript is a programming language";
// let arr = str.split(" ");
// arr.sort((a,b)=>a-b);
// console.log(arr);


// Function definition
function maximum_product_of_three_numbers(a) {
    let result = [];
   
    // let max = Math.min(...a)
    for(let i = 0; i<a.length;i++){
      for (let j = i+1; j < a.length; j++) {
       for (let k = j+1; k < a.length; k++) {
        result=a[i]*a[j]*a[k]
       } 
      } 
    }
  return Math.max(result);
}
console.log(maximum_product_of_three_numbers([-10,-10,4,2,7,5]));

  