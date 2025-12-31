function jazzify(arr){
    let result = [];
    for(let i = 0; i<arr.length; i++){
        if(arr[i].endsWith("7")){
            result.push(arr[i])
        }
        else{
            result.push(arr[i] + 7);
        }
    }
return result;

}
console.log(jazzify(["G", "E","F","H"]));
console.log(jazzify(["G7", "E7","F7","H7"]));
console.log(jazzify(["G", "E","F7","H7"]));
console.log(jazzify([]));



//
let str = "hello how are you";
let reversedStr = str.split(" ").reverse().join(" ");
console.log(reversedStr); 
