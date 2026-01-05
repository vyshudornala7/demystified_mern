// console.log("Inside app. js");

// DOM manipulation
// Document Object Model: tree like representation of HTMLDocument
// console.log(document);
// Manipulation: CRUD Operations
// Create -Retreive - Update - Delete

const errorBtn = document.getElementById("error-btn");
console.log(errorBtn)
errorBtn.textcontent = "Error"

const successBtn = document.getElementById("success-btn")
successBtn.textcontent = "Success"

const infoText = document.getElementById("info-text")

function handClickOnErrorBtn(){
    console.log("Error Button has been clicked!");
    if(infoText.classList.contains("success.text")){
        infoText.classList.remove("success.text")
    }
    infoText.classList.add("error-text")
    infoText.textcontent = "Error has been occured"
}

errorBtn.addEventListener("click",handleClickErrorBtn);

// hof: higher order function
// callback function

function handleClickOnSucccessBtn(){
    console.log("Success Button has been clicked!");
    if(infoText.classList.contains("error-text")){
        infoText.classList.remove("error-text")
    }
    infoText.classList.add("success-text")
    infoText.textcontent = "succes!"
}

successBtn.addEventListener("click",handleClickOnSucccessBtn)