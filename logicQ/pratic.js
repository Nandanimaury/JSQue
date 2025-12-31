function smallestMulti(n) {
    
    let multiple = 0;
    
    for (let i = 1; i <= n; i++) {
        if(n % 2===0){
            return n
        }
        else{
            return n*2;
        }
    }
    
    return multiple;
    
    
}

console.log(smallestMulti(5));
console.log(smallestMulti(6));

