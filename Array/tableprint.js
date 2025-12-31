function PrintTable(num) {
    let table = '';
    for (let i = 1; i <= 10; i++) {
        table += `${num} X ${i}  = ${num*i}\n`;
    }
    return table;
}
let num = PrintTable(5);
console.log(num);
