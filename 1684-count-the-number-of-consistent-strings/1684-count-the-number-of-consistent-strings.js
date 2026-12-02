/**
 * @param {string} allowed
 * @param {string[]} words
 * @return {number}
 */
var countConsistentStrings = function(allowed, words) {
    const map = new Map();

    for(let ch of allowed){
        map.set(ch, true);
    }

    let cnt = words.length;

    for(let word of words){
        for(let ch of word){
            if(!map.get(ch)){
                cnt--;
                break;
            }
        }
    }

    return cnt;
};