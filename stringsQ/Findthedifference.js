function Findthedifference(s , t) {

    let a = s.length;
    let b = t.length;
    
    for(let i = 0; i <= a; i++){
        let res = 0;
        for(let j = 0; j< b; j++){
            if(a[i] !== b[j]){
                return res = b[j]
            }
        }
    }
    
}
console.log(Findthedifference(("abcd" ) ("abcde")));
