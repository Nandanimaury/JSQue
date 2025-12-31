//Print Birth  Details
// var birthDate = 22;
// console.log(birthDate);
// var birthMonth = "Apr";
// console.log(birthMonth);
// var birthYear = 1999;
// console.log(birthYear);	

function stringSort(arr) {
    let str = arr[0].split(",");
    let str1 = arr[1].split(",");
    let result = [];
   for (let i = 0; i < str.length; i++) {
    for (let j = 0; j < str1.length; j++) {
        if(str[i] === str1[j]){
            result.push(str[i]);
            break;
        }
        
    }
    
    }
    return result;
}
console.log(stringSort(["1,3,4,13,7", "1,3,13,2,6"]));

