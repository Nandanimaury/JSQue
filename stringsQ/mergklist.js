function mergKList(s) {
    let result = [];
    for (let i = 0; i < s.length; i++) {
        for (let j = 0; j < s[i].length; j++) {
           result.push(s[i][j])
            
        }
        
    }
    return result.sort();
}
console.log(mergKList([[1,4,5],[1,3,4],[2,6]]));
