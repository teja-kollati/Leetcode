/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(hamsters) {
    let n = hamsters.length;
    const places = new Array(n).fill(0);

    let hamstersCount = 0;
    let dummyCount = 0;

    for(let i = 0; i < n; i++){
        if(hamsters[i] === "H"){
            hamstersCount++;
            dummyCount++;
        }
        if(dummyCount === 3){
            return -1;
        }
        if(hamsters[i] === "."){
            dummyCount = 0;
        }
    }

    if(hamstersCount === 0) return 0;
    if(hamstersCount === n) return -1;

    if((hamsters[0] === "H" && hamsters[1] !== ".") || (hamsters[n - 2] !== "." && hamsters[n - 1] === "H")) return -1;

    for(let i = 0; i < n; i++){
        while(i < n && hamsters[i] === ".") i++;
        if(i >= n) break;
        if(i === n - 1){
            places[i - 1] = 1;
        }
        if(places[i - 1] === 1){
            continue
        }
        else{
            places[i + 1] = 1;
        }
    }
    return places.reduce((acc,val) => acc + val);
};