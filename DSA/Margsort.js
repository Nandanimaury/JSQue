function mergeSortedArrays(a, b) {
    let i = 0, j = 0;
    let res = [];

    while (i < a.length && j < b.length) {
        if (a[i] < b[j]) {
            res.push(a[i]);
            i++;
        } else {
            res.push(b[j]);
            j++;
        }
    }
    while (i < a.length){
        res.push(a[i++]);
    }
    while (j < b.length){
    res.push(b[j++]);
    } 
        

    return res;
}

console.log(mergeSortedArrays([1, 3, 7], [2, 4, 9]));


////////////////////////////////////////////////////////

let arr1 = [1,2,3];
let arr2 = [4,5,6];
let merged = [];
let k = 0;

for (let i = 0; i < arr1.length; i++) {
  merged[k] = arr1[i];
  k++;
}

for (let i = 0; i < arr2.length; i++) {
  merged[k] = arr2[i];
  k++;
}

console.log(merged);
// [1, 2, 3, 4, 5, 6]

