//Longest Substring Without Repeating Characters
function Longestsubstringwithoutreapitingcharoter(a) {
    let letters = a.split("");
    let max = 0;
    let result = [];
    for (let i = 0; i < letters.length; i++) {
        let char = letters[i];
        if (result.indexOf(letters[i]) !== -1) {
            let duplicateindex = result.indexOf(char)
            result = result.splice(duplicateindex+1)  
        }
        result.push(char)
        if (result.length>max) {
            max = result.length;
        }
    }
    return max;

}
console.log(Longestsubstringwithoutreapitingcharoter("devd"));
// function mergeKLists(lists) {
//      let result = [];

//   for (let item of lists) {
//     if (Array.isArray(item)) {
//       result = result.concat(mergeKLists(item));  
//     } else {
//       result.push(item);                      
//     }
//   }

//   return result.sort();
    
// }
// console.log(mergeKLists([[1,4,5],[1,3,4],[2,6]]));
