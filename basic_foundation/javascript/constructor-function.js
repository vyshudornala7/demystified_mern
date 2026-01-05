function BankAccount(accountHolderName, accountNumber, balance) {

  this.accountHolderName = accountHolderName;
  this.accountNumber = accountNumber;
  this.balance = balance;

  this.getAccountDetails = function () {
    console.log("Account Holder:", this.accountHolderName);
    console.log("Account Number:", this.accountNumber);
    console.log("Balance:", this.balance);
  };
}


BankAccount.prototype.deposit = function (amount) {
  if (amount <= 0) {
    console.log("Deposit amount must be greater than 0");
    return;
  }
  this.balance += amount;
  console.log("Deposited:", amount);
  console.log("Remaining Balance:", this.balance);
};

BankAccount.prototype.withdraw = function (amount) {
  if (amount <= 0) {
    console.log("Withdraw amount must be greater than 0");
    return;
  }

  if (amount > this.balance) {
    console.log("Insufficient balance");
    return;
  }

  this.balance -= amount;
  console.log("Withdrawn:", amount);
  console.log("Remaining Balance:", this.balance);
};

BankAccount.prototype.checkBalance = function () {
  console.log("Current Balance:", this.balance);
};

const vaishnaviAccount = new BankAccount("Vaishnavi","ACC1001",10000);
console.log(vaishnaviAccount);

vaishnaviAccount.deposit(5000);     
vaishnaviAccount.withdraw(3000);    
vaishnaviAccount.checkBalance();    
