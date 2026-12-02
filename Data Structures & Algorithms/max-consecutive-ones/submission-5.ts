class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let m = 0;
        let cons = 0;
        for(let i = 0; i < nums.length; i++){
            if(nums[i] == 1){
                cons++;
                m = Math.max(m, cons);
            } else {
                cons = 0;
            }
        }
        return m;
    }
}
