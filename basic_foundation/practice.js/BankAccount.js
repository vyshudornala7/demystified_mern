class BankAccount{

    constructor(accountHolder,balance){
        this.accountHolder = accountHolder;
        this.balance = balance;
    }

    deposit(amount){
        this.balance = this.balance + amount;
        console.log("Deposit");
        console.log("update balance:",this.balance);
    }

    withdraw(amount) {
        if(amount > this.balance){
            console.log("Insufficient balance");
        }
        else{
            this.balance = this.balance - amount;
            console.log("withdrawal successful");
            console.log("updated Balance:", this.balance);
        }
    }

    getBalance() {
        console.log("current blanace:", this.balance);
    }
}

const myAccount = new BankAccount("Vaishnavi",10000);

myAccount.getBalance();
myAccount.deposit(2000);
myAccount.withdraw(4000);
myAccount.withdraw(9000);