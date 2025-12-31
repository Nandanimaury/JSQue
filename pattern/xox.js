// let n = 4 , m=4;
// let i = 0;
// while (n>i) {
//     let j = 0;
//     let row = " ";
//     while (j<m) {
//         if ((i+j)%2==0) {
//             row += "X"
            
//         }else{
//            row+="O"
//         }
//         j++;
//     }
//     console.log(row)
//     i++
// }

let n = 4;
let i = 0;
while (i < n) {
    let j = 0;
    let line = "";

    while (j < n) {
        line += (i + j) % 2 === 0 ? "X" : "O";
        j++;
    }

    console.log(line);
    i++;
}
