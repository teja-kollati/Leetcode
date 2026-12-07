/**
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
var findContentChildren = function(g, s) {
    g.sort((a,b) => a - b);
    s.sort((a,b) => a - b);

    let j = 0;
    let contentChildrens = 0;
    
    for(let i = 0; i < g.length; i++){
        while(s[j] < g[i])  j++; 
        if(g[i] <= s[j] && j < s.length){
            contentChildrens++;
            j++;
        }
    }

    return contentChildrens;
};