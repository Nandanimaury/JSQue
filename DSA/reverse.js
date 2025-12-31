// function reverseArray(arr) {
//     let left = 0;
//     let right = arr.length-1;
//     while (left < right) {
//        [ arr[left],arr[right] ]= [arr[right],arr[left]];
//        left++;
//        right--;   
//     }
//     // console.log(arr.join(" "))
//     return arr;
// }
// console.log(reverseArray([1, 4, 3, 2, 6, 5]));

// function find_longestSubArray_0s_1s(a) {
//      let c = 0
//      let s = {};
//      let c1 =0;
//     for(let i = 0; i <= a.length; i++){  
//         if (a[i]==0) {
//            c+= -1;
//        }else {
//         c+=1;
//        }
//        if (c==0) {
//         c1 = i+1;
//        }
//        if (s[c]!=undefined) {
//         let l = i-s[c]
//         if (l>c1) {
//             c1=l;
//         }else{
//             s[c]=i
//         }
//        }
//     }
//     return c1;
// }
// console.log(find_longestSubArray_0s_1s([0, 1, 0, 1]));


