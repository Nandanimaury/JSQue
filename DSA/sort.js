function withoutSortm(arr) {
    //  let s = [];
    // for (let i = 0; i < arr.length; i++) {
    //    for (let j =i+1; j < arr.length; j++) {
    //        if (arr[i] > arr[j]) {
    //             s = arr[i]
    //            arr[i] = arr[j]
    //            arr[j] = s;  
    //        }
    //     } 
    // }

    arr.sort((a,b)=>a-b)

    console.log(arr);  
    let c = 1;
    let c2 = 1;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i+1]-arr[i] == 1) {
            c++; 
        }
    else{
        if(c>c2){
          c2 =c;
        }
        c = 1;
        }
    }
   console.log(c2);
}
console.log(withoutSortm([51,1,2,50,53,7,52,8,6]));
