function margSortArray(arr,arr1) {  
    // let n =   arr.length+arr1.length;  
    let A = [];
    for (let i=0,j=0,k=0; i<arr.length+arr1.length; i++) {
        if (j == arr.length) {
           A[i] = arr1[k]    
           k++; 
        }
        else if(k == arr1.length){
           A[i] = arr[j]
           j++;
        }
        // console.log()
        else if (arr[j] < arr1[k]) {
            A[i]= arr[j]
            j++;
        }else{
            A[i]= arr1[k]
            k++;
        }
        
    } 
    return (A);
}
console.log(margSortArray([1,3,4,7],[2,3,5])) ;


