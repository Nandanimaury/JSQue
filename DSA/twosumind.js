function towSumofIndex(arr,target) {
    let map = {}
    for (let i = 0; i < arr.length; i++) {
        let index = target - arr[i];
        if (map[index]!==undefined) {
            return [map[index],i]
        }  
        map[arr[i]]=i; 
    }
    return [];
}
console.log(towSumofIndex([2,4,3,6,8,5],9));

// function towSumofIndex(arr,target) {
//     let c = [];
//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i+1; j < arr.length; j++) { 
//             if (arr[i]+arr[j] === target) {
//              c = [j,i]
//             //  console.log(c);
//             } 
//         }
//     }
//     return c;
// }
// console.log(towSumofIndex([2,4,3,6,8,5],6));

