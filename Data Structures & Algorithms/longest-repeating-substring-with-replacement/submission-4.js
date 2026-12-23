class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let left = 0;
        let maxFreq = 0;
        let maxLength = 0;
        const count = {};

        for (let right = 0; right < s.length; right++) {
            const currentChar = s[right];
            count[currentChar] = (count[currentChar] || 0) + 1;
            maxFreq = Math.max(maxFreq, count[currentChar]);

            // check if the window is valid?
            if ((right - left + 1) - maxFreq > k) {
                count[[s[left]]]--;
                left++;
            }

            maxLength = Math.max(maxLength, right - left + 1);
        }

        return maxLength;
    }
}
