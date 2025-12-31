function removeDuplicates(arr) {
    // return [...new Set(arr)].sort((a,b) => a-b).reverse().reduce((acc, arr) => acc + arr, 0);
return arr.map(arr => arr + 5).filter(arr => arr >= 9).sort((a,b) => a-b);
}

console.log(removeDuplicates([1, 3, 2, 2, 5, 1, 4])); // Output: [1, 2, 3, 4, 5]
