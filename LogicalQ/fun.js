function assiganString(arr) {
    let res = [];
    for (let i = 0; i < arr.length; i++) {
        let count = 0;
        for (let j = 0; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                count++;
            }
        
        }
        if (count === 2) {
            res.push(count);
            
        }
        
    }
    return res;
}
console.log(assiganString([4,1,2,2,1,2,2,2]));
