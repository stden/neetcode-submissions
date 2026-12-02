impl Solution {
    pub fn find_max_consecutive_ones(nums: Vec<i32>) -> i32 {
        let mut m = 0;
        let mut cons = 0;
        for x in nums {
            if x == 1 {
                cons += 1;
                if cons > m {
                    m = cons;
                } 
            } else {
                cons = 0; 
            }
        }
        return m
    }
}
