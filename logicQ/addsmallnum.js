function addSmallNumber(arr){
    arr.sort((a,b) =>a-b);
    let result = [];
    for(let i = 0; i < arr.length; i++){
        if(arr[i]>0){
            result.push(arr[i]);

        } 
    }
    return result[0]+result[1];
}


console.log(addSmallNumber([19, 5, 33, 2, 12]));
console.log(addSmallNumber([-1, 12, 33, -2, 12]));