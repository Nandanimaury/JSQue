function MedianTwoSortArray(a,b) {
let m = a.length + b.length;
let n =[];
for (let i=0,j=0,k=0; i < m; i++) {
    if (j == a.length) {
        n[i] = b[k]
        k++        
    }else if (k==b.length) {
        n[i] = a[j]
        j++;
    }
    else if (a[j]<b[k]) {
        n[i] = a[j];
        j++; 
    }
    else{
        n[i]=b[k];
        k++;
    }
}
return (n);  
}
console.log(MedianTwoSortArray([1,3,2,4],[5]))