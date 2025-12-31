//Using two pointer
// function TwoSum(num,target) {
// num.sort((a,b)=>a-b); 
// let left = 0;
// let right = num.length-1;
// while (left < right) {
//     let sum = num[left] + num[right];
//     if (sum == target) {
//         return true;
//     }else if (sum < target) {
//         left++;
//     } else {
//         right--;
//     }
// }
// return false;
// }
// console.log(TwoSum([ 12, 34, 13, 4, 8, 5 ],18));



// Binary surch 
function twoSum(arr,target) {
    let l = 0;
    let r = arr.length-1;
    while (l <= r) {
        let mid = Math.floor(l+r)/2;
        if (arr[mid]===target) {
            return mid;
        }else if (arr[mid]<target) {
            l = mid+1;
        } else {
            r = mid-1;
        }        
    }
    return -1;
}
console.log(twoSum([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 23));
