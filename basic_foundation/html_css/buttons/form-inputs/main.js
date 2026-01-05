const fullNameInput = document.getElementById("fullName")
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const registerBtn = document.getElementById("register-btn");
const genderInputs = document.getElementsByName("gender");
console.log(typeof genderInputs);
const batchSelected = document.getElementById("batch");
console.log(batchSelected);


registerBtn.addEventListener("click", function(){
    const fullNameValue = fullNameInput.Value;
    const emailValue = emailInput.value;
    const passwordValue = passwordInput.value;

let selectedGender = null;
for (let gender of genderInputs){
    if(gender.checked){
        selectedGender = gender.value;
        break;
    }
w
}
const selectedBatch = batchSelected.value;
    const submissionDetails = {
        fullName : fullNameValue,
        email: emailValue,
        password: passwordValue,
        gender: selectedGender,
        batch: selectedBatch

    };
    console.log(submissionDetails); //API Backend Sever call
} );