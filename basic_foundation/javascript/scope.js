console.log("Function Hoisting and Function Scope");

function ClassicFunction( num, bool, str){
    console.log("Inside Classic Function")
    console.log(num, bool, str);
    let username = "sundeep Dasari Classic"
    console.log(username);

}
 classicFunction(1,true,"Hello World!") // Function Invocation/ Call => arguments
 const arrowFunction=()=>{
     console.log("Inside Classic Function")
    console.log(num, bool, str);
    let username = "sundeep Dasari Classic"
    console.log(username);

 }

 // () => {}
arrowFunction(1,true, "Hello World!");

// Function Expression
// F = ma
// y =x2 +3x +5

const classicFunctionExpression = function() {
    console.log("this is the classic function expression")
}
classicFunctionExpression();