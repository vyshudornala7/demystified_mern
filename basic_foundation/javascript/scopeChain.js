 let count = 0;
 const counter=()=> {
    let count = 0;

    const increment =() =>{
        count = count + 1;
        console.log("count:",count);
       
     }

    const decrement =()=> {
         count = count - 1;
         console.log("count:", count);
        
    }

    const obj = {increment,decrement};
     return funcArr;
     
 }

 const{increment,decrement} = counter(); //array Destructuring

// // const returnedFuncArr = counter()
// // console.log(returnedFuncArr);

 // const increment = returnedFuncArr[0]
 // const decrement = returnedFuncArr[1]

increment();
decrement();



// increment();
// increment();
// increment();
// decrement();
// increment();
// decrement();
// decrement();



// scripts
let numOne = 1;
let numTwo = 2;
 
function outerFunc(){ // Local
    console.log(numOne)
    console.log(numTwo)
    let numThree = numOne + numTwo;
    console.log(numThree);
    
    function innerFunc(){ // Local
        console.log(numThree);
        let numfour = numThree + 1;
        console.log (numFour)
    }

    console.log(innerFunc);

    return innerFunc;
}

// const returnedInnerFunc = outerFunc();
// returnedInnerFunc();












