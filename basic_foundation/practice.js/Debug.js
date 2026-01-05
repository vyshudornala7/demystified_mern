class User {

    constructor(name) {
       this.name = name;
    }
    sayHello() {
        console.log("Hello", this.name);
    }
}

const u1 = new User("Sandeep");

u1.sayHello(); 


// 1. Why is undefined printed? 
//  Name = name
// 2. What is missing in the constructor?
//  this.
// 3. Fix the code.
// 4. Explain what this refers to here.
// it refers to the current object