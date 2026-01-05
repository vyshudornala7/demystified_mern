console.log("Function Hoisting and Function Scope");

function classicFunction(num,bool,str){
    console.log("Inside Clssic Function")
    console.log(this)
}
 classicFunction(1,true,"Hello World!")

 console.log("GEC: ", this); // Window

 const obj = {
    username: "Sundeep Dasari",
    getname: function (){
        console.log("Inside obj")
        console.log(this);
    },
    age: 24,
    loaction: "durgam cheruvu",
    getlocation: () => {
        console.log("Inside getlocation Arrow Function: ", this);
    },

    getAge: function() {
        console.log("this inside getAge classic func: ",this);
        const innerFunc = () => {
            console.log("this inside innerFunc -> getAge: ",this);
        }
        return innerFunc;
    }

 }

 obj.getlocation();
 const classicFuncBody = obj.getAge;
 const returnedInnerFunc = classicFuncBody();
 returnedInnerFunc();


 const arroeFunction = (num,bool,str) => {
    console.log("Inside Arrow Function")
    console.log(this);
 }

 arrowFunction(1, true, "Hello World! ");
