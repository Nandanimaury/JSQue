
// let i = 1;
// while (i <= 4) {
//     let b = 1;
//     let pat = "";
//     while (b <= i) {
//        pat += "* "; 
//        b++;
//     }
//     i = i + 1;
//     console.log(pat);
// }

// let n = 4;
// for (let i = 0; i <= n; i++) {
//     let row = "";
//     for (let j = 0; j <= n-i; j++) {
//         row += "* "; 
//     }
//     console.log(row);
// }

// let r = 4;
// for (let i = 0; i <= r; i++) {
//     let ro = "";
    
//     for (let j = 0; j <= n-i; j++) {
//         ro += " "; 
//     }
//     for (let k = 0; k < i; k++) {
//        ro += "*";
        
//     }
//     console.log(ro);
// }



let arr = ['3' , '3 3' ,'9 100 5', '4 36 6','2 34 76'];
for (let i = 1; i < arr.length; i += 2) {
    let num = (arr[i] , arr[i+1]).split(" ").map(Number);
    // console.log(num);
    let [a ,b ] = arr[i];
    console.log(num,a,b);
}


// let n = 5;
// for (let i = 1; i < n; i++) {
//     let r = "";
//     for (let j = i; j < n; j++) {
//        r += j + " ";     
//     }
//     console.log(r);
// }// output =>
// 1234
// 234
// 34
// 4

// / let n = 5;
// for (let i = n; i >= 1; i--) {
//     let r = "";
//     for (let j = i; j < n; j++) {
//        r += j + " ";     
//     }
//     console.log(r);

// function Patern_Piramid(p) {
//     let  dimond = "";
//     for (let i = 0; i < p; i++) {
//         dimond += i ;
//         for (let j  = 1; j  < p-i; j ++) {
//             dimond += j; 
       
//         }

//         for (let k = 0; k < i; k++) {
//             dimond += "* ";
            
//         }
//         dimond += "\n"
//     }
//     return dimond;
// }
// console.log(Patern_Piramid(5));


// let n = 5;
// for (let i = 1; i < n; i++) {
//     let r = "";
    // r += i + " " ; 
    // let c = "";
//     for (let j = i; j < n; j++) {
//                      r += j + " ";
        
//     }
//     console.log(r);
// }



                          

//   let str = "ABCDE"
//   let row = " "
//   for(let i= 0;i<str.length;i++){
//      for(let j = 0 ;j<str.length-i-1;j++){
//         row += " ";
//      }
//      for(let k=0;k<=i;k++){
//         row += str[k]
//      }
//      let row1 = row;
//      for(let a = row1.length-2;a >=0 ; a--){
//         row += row1[a]
//         // console.log(row)
//      }
//      console.log(row)
//      row = ""
//   }

//   for(let i=str.length-2;i>=0;i--){
//      for(let j =0; j<str.length-i-1;j++){
//         row += " ";
//      }
//      for(let k=0;k<=i;k++){
//         row += str[k]
//      }
//      let row1 = row;
//      for(let a = row1.length-2;a >=0 ; a--){
//         row += row1[a]
//         // console.log(row)
//      }
//      console.log(row)
//      row = ""
//   }
  
 



                          