/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function(nums) {
    let numbers = new Array(nums.length + 1).fill(1);

    for(let num of nums){
        numbers[num] = 0;
    }

    let result = [];

    for(let i = 0; i < numbers.length; i++){
        if(numbers[i] && i){
            result.push(i)
        }
    }
    return result;
};