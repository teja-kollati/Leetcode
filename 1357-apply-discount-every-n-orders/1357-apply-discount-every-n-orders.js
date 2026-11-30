/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.products = products;
    this.prices = prices;
    this.customerNumber = 0;
    this.map = new Map();

    for(let i = 0; i < products.length; i++){
       this.map.set(products[i], prices[i]);
    }
};

/** 
 * @param {number[]} product 
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function(product, amount) {
    this.customerNumber++;
    let totalBill = 0;
    for(let i = 0; i < product.length; i++){
        totalBill += amount[i] * this.map.get(product[i])
    }
    if(this.customerNumber === this.n){
        this.customerNumber = 0;
        return totalBill * ((100 - this.discount) / 100);
    }
    else{
        return totalBill;
    }
};

/** 
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */