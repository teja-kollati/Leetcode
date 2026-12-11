/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
var divisorSubstrings = function(num, k) {
    let window = "";
    let count = 0;
    const numInString = num.toString();
    for(let i = 0; i < k; i++){
        window += numInString[i];
    }

    if(num % Number(window) === 0 && window != 0){
        count++;
    }

    for(let i = k; i < numInString.length; i++){
        window -= Number(numInString[i - k]) * Math.pow(10, k - 1);
        window += numInString[i];
        if(num % Number(window) === 0 && window != 0){
            count++;
        }
    }
    return count;
};