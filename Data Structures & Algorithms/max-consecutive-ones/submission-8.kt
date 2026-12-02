class Solution {
    fun findMaxConsecutiveOnes(nums: IntArray): Int {
        var m : Int = 0;
        var cons : Int = 0;
        for(x in nums){
            if(x == 1){
                cons++;
                if(cons > m) m = cons;
            } else {
                cons = 0;
            }
        }
        return m;
    }
}
