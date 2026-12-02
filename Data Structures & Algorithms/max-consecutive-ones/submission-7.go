func findMaxConsecutiveOnes(nums []int) int {
	var m = 0;
	var cons = 0;
	for _, v := range nums {
		if(v == 1){
			cons++;
			if(cons > m){
				m = cons;
			} 
		} else {
			cons = 0;
		}
	}
	return m;
}
