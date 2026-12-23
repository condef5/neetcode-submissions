class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        const n = s1.length;
        const m = s2.length;

        if (n > m) return false;

        const need = new Array(26).fill(0);
        const window = new Array(26).fill(0);
        const aCode = 'a'.charCodeAt(0);

        // initialize state
        for (let i = 0; i < n; i++) {
            need[s1.charCodeAt(i) - aCode]++;
            window[s2.charCodeAt(i) - aCode]++
        }

        let diff = 0;

        for (let i = 0; i <= 26; i++) {
            if (window[i] !== need[i]) diff++;
        }

        if (diff === 0) return true;

        const update = (index, delta) => {
            if (window[index] !== need[index]) diff--;

            window[index] += delta;

            if (window[index] !== need[index]) diff++;
        }

        for (let right = n; right < m; right++) {
            const incoming = s2.charCodeAt(right) - aCode;
            const outgoing = s2.charCodeAt(right - n) - aCode;

            update(incoming, 1)
            update(outgoing, -1)

            if (diff === 0) return true;

        }

        return false;
    }
}