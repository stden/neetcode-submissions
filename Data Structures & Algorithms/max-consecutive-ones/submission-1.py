class Solution:
    def findMaxConsecutiveOnes(self, nums: List[int]) -> int:
        m = 0
        cons = 0
        for x in nums: 
            if x == 1:
                cons += 1
                if cons > m:
                    m = cons
            else:
                cons = 0
        return m