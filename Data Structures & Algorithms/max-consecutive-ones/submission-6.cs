public class Solution {
    public int FindMaxConsecutiveOnes(int[] nums) {
        int m = 0;
        int cons = 0;
        foreach (var x in nums){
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