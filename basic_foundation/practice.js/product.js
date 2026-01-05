class Product{

    constructor(Name,Price,Quantity){
        this.Name = Name;
        this.price = Price;
        this.quantity = Quantity;
    }

    getTotalValue(){
        const totalValue = this.price * this.quantity;
        console.log("total value of",this.Name,":",totalValue);
    }

    updateQuantity(newQuantity){
        this.quantity = newQuantity;
        console.log("updated quantity of",this.Name,":",this.quantity);
    }

}

const Product1 = new Product("suncreen", 800,2);
const Product2 = new Product("Moistrizer",900,3);

// product1 method

Product1.getTotalValue();
Product1.updateQuantity(4);
Product1.getTotalValue();

// product2 method

Product2.getTotalValue();
Product2.updateQuantity(5);
Product2.getTotalValue();

