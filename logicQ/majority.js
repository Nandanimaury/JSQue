function majority_arr(a) { 
    let len = a.length;
    for (let i = 0; i <= len; i++) {
      let c = 1;
      for (let j = 0; j < len.length; j++) {
       if (a[i] === a[j]) {
        c++; 
       } 
      }
      if (c >= len/2) {
        return a[i];
        
      }
    }
    // return 'no majority';
}
console.log(majority_arr([1,2,4,2,2]));

 

