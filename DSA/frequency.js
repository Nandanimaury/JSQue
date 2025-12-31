let arr = [1, 2, 2, 3, 1, 4, 2];
let freq = {};

for (let i = 0; i < arr.length; i++) {
    let item = arr[i];

    if (freq[item]) {
        freq[item]++;
    } else {
        freq[item] = 1;
    }
}

for (let key in freq) {
    console.log(key + " = " + freq[key] );
}
