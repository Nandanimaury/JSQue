function CantainorWithMostWater(height) {
    let right = height.length-1;
    let left = 0;
    let ans = 0;
    while (left <  right) {
        let width = right-left;
        let h = Math.min(height[left],height[right]);
        let area = width*h;
        ans = Math.max(ans,area)
        if (height[left] < height[right]) {
            left++;  
        }else{
            right--;
        }
    }
    return ans;
}
console.log(CantainorWithMostWater([1,8,6,2,5,4,8,3,7]));
