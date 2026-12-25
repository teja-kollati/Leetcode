/**
 * @param {number[]} nums
 */
var NumArray = function(nums) {
    this.prefixSumArray = new Array(nums.length + 1).fill(0);

    for(let i = 0; i < nums.length; i++){
        this.prefixSumArray[i + 1] = nums[i] + this.prefixSumArray[i];
    }
    console.log(this.prefixSumArray)
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function(left, right) {
   return this.prefixSumArray[right + 1] - this.prefixSumArray[left]; 
};

/** 
 * Your NumArray object will be instantiated and called as such:
 * var obj = new NumArray(nums)
 * var param_1 = obj.sumRange(left,right)
 */