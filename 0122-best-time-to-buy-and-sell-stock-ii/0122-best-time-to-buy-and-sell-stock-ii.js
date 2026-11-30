/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let costPrice = prices[0];
    let profit = 0;
    
    let i = 0;

    while(i < prices.length){
        while(prices[i] < prices[i + 1]){
            i++;
        }
        profit += prices[i] - costPrice;
        costPrice = prices[i + 1];
        i++
    }
    return profit;
};