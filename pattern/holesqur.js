let r = 5;
let r1 = "";
for (let i = 0; i < r; i++) {
    r1 += "+ ";
   
}
console.log(r1);

let n = 5;
for (let i = n; i >= 1; i--) {
    let str = "* ";
    let space  = '  ';
    for (let j = n-i; j >= 0; j--) {
        space += ". "
        
    }
    // console.log(space.repeat(n-i)+str.repeat(i));
    console.log(str,space);
    
}