let arr = [1,2,3,4,5,6,2,4,5];
let freq ={};
for (let i = 0; i < arr.length; i++) {
    if (freq[arr[i]]) {
        freq[arr[i]]++;
    }else{
        freq[arr[i]] = 1;
    }
}
console.log(freq)