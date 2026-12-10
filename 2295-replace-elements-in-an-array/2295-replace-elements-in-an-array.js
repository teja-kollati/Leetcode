/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    const map = new Map();

    for(let i = 0; i < nums.length; i++){
        map.set(nums[i], i);
    }

    for(let operation of operations){
        if(map.has(operation[0])){
            nums[map.get(operation[0])] = operation[1];
            map.set(operation[1], map.get(operation[0]))
        }
    }

    return nums;
};