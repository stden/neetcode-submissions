class Solution {
public:
    int findMaxConsecutiveOnes(vector<int>& nums) {
        int m = 0;
        int cons = 0;
        for(int x : nums){
            if(x == 1){
                cons++;
                if(cons > m) m = cons;
            } else {
                cons = 0;
            }
        }
        return m;        
    }
};