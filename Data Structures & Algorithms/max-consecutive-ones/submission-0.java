class Solution {
    public int findMaxConsecutiveOnes(int[] nums) {
        int m = 0;
        int con = 0;
        for(int x : nums){
            if(x == 1){
                con++;
                if(con > m) m = con;
            } else {
                con = 0;
            }
        }
        return m;
    }
}