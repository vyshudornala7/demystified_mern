const noteInput = document.querySelector(".noteInput");
const addBtn = document.querySelector(".addBtn");
const notesList = document.querySelector(".notesList");

addBtn.addEventListener("click", function () {

    const noteText = noteInput.value.trim();
    if (noteText === "") {
        alert("Please enter a note");
        return;
    }

    const li = document.createElement("li");
    li.textContent = noteText;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
        notesList.removeChild(li);
    })

    li.appendChild(deleteBtn);
    notesList.appendChild(li);
     noteInput.value = "";
})


const searchInput = document.querySelector(".searchInput");
const searchBtn = document.querySelector(".searchBtn");
const notFoundMsg = document.querySelector(".notFoundMsg");
searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase();
    const items = document.querySelectorAll(".itemList li");
    let found = false;
    items.forEach(function (item) {

         const itemText = item.textContent.toLowerCase();
        if (itemText.includes(searchText)) {
            item.style.display = "block";   // show
        } else {
            item.style.display = "none";    // hide
        }
    })
})

const textArea = document.querySelector(".textArea");
const counterText = document.querySelector(".counterText");
const MAX_LENGTH = 100;

textArea.addEventListener("input", function () {

    if (textArea.value.length > MAX_LENGTH) {
        textArea.value = textArea.value.slice(0, MAX_LENGTH);
    }
    const currentLength = textArea.value.length;
    counterText.textContent = currentLength ;

    if (currentLength === MAX_LENGTH) {
        counterText.classList.add("limit");
    } else {
        counterText.classList.remove("limit");
    }
})

const headers = document.querySelectorAll(".accordion-header");

headers.forEach(function (header) {
    header.addEventListener("click", function () {
        headers.forEach (function (h) {
            if (h.classList.contains("active")) 
                h.classList.remove("active");
            }
        )

        header.classList.add("active");
    })
})

// DOM selection
const thumbnails = document.querySelectorAll(".thumb");
const modal = document.querySelector(".modal");
const modalImg = document.querySelector(".modalImg");
const closeBtn = document.querySelector(".closeBtn");

// click on image thumbnails
thumbnails.forEach(function (img) {
    img.addEventListener("click", function () {

        // read image src
        const src = img.getAttribute("src");

        // set modal image src
        modalImg.setAttribute("src", src);

        // show modal
        modal.classList.add("active");
    });
})

// click on overlay
modal.addEventListener("click", function () {
    modal.classList.remove("active");
})

// stop propagation on modal content
modalImg.addEventListener("click", function (event) {
    event.stopPropagation();
})

// click on close button
closeBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    modal.classList.remove("active");
})

