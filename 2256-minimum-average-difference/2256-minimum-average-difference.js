
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    const prefixSum = [nums[0]];

    for (let i = 1; i < nums.length; i++) {
        prefixSum[i] = prefixSum[i - 1] + nums[i];
    }

    let minIndex = 0;
    let minAverageDifference = Infinity;

    for (let i = 0; i < nums.length; i++) {
        let leftSum = prefixSum[i];

        let rightSum = prefixSum[nums.length - 1] - prefixSum[i];

        let leftAverage = Math.floor(leftSum / (i + 1));

        let rightAverage = 0;

        if (i !== nums.length - 1) {
            rightAverage = Math.floor(rightSum / (nums.length - i - 1));
        }

        let difference = Math.abs(leftAverage - rightAverage);

        if (difference < minAverageDifference) {
            minAverageDifference = difference;
            minIndex = i;
        }
    }

    return minIndex;
};