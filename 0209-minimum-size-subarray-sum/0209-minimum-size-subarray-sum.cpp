class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int currentSum = 0;
        int minSize = nums.size() + 1;

        int left = 0;

        for(int right = 0; right < nums.size(); right++){
            currentSum += nums[right];
            while(currentSum >= target){
                minSize = min(minSize, right - left + 1);
                currentSum -= nums[left];
                left++;
            }
        }
        return (minSize == nums.size() + 1) ? 0 : minSize;
    }
};