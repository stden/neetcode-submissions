class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        var m = 0;
        var cons = 0;
        for(let i = 0; i < nums.length; i++){
            if(nums[i] == 1){
                cons++;
                if(cons > m) m = cons;
            } else {
                cons = 0;
            }
        }
        return m;
    }
}
