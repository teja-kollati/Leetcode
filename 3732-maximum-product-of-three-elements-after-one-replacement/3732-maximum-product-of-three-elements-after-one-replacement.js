/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let largest = 0;
    let secondLargest = 0;

    for(let num of nums){
        num = Math.abs(num)
        if(largest < num){
            [largest, secondLargest] = [num, largest];
        }
        else if(secondLargest < num){
            secondLargest = num;
        }
    }

    return largest * secondLargest * Math.pow(10, 5);
};