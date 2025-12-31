function Printhcf(a,b,c,d) {
    let n = Math.min(a,b,c,d);
    let hcf = 1;
    for (let i = 0; i <= n; i++) {
        if (a%i===0&&b%i===0&&c%i===0&&d%i===0) {
            hcf = i;
            
        }
        
    }
    return hcf
    
}
console.log(Printhcf(12,34,10,4))