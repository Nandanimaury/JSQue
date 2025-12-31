function remove_duplicate(a,b) {
    let result = [];
    let arr = a.concat(b).sort((a,b)=>a-b);
   
    for (let i = 0; i < a.length; i++) {
        for (let j = i+1; j < b.length; j++) {
           if (arr[i] === arr[j]) {
            result.push(filter(a[i]!=b[j]))
           }   
        }
    }
    return result;
    
}
console.log(remove_duplicate([1,3,5,7,8],[9,8,7,43,1,3]));

/////////////////////////////////////////////////////////////////////

let arr1 = [1, 2, 3];
let arr2 = [3, 4, 5];
let merged = [];
let k = 0;

// add arr1
for (let i = 0; i < arr1.length; i++) {
  let found = false;

  for (let j = 0; j < k; j++) {
    if (merged[j] === arr1[i]) {
      found = true;
      break;
    }
  }

  if (!found) {
    merged[k] = arr1[i];
    k++;
  }
}

// add arr2
for (let i = 0; i < arr2.length; i++) {
  let found = false;

  for (let j = 0; j < k; j++) {
    if (merged[j] === arr2[i]) {
      found = true;
      break;
    }
  }

  if (!found) {
    merged[k] = arr2[i];
    k++;
  }
}

console.log(merged);
// [1, 2, 3, 4, 5]

