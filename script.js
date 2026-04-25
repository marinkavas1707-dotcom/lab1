const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    let inputBoxValue = inputBox.value;
    let li = document.createElement("li");
    li.innerHTML =inputBox.value;
    let span = document.createElement("span");
    span.innerHTML = "&#x2715;"
    li.appendChild(span);
    listContainer.appendChild(li);
    inputBox.value = "";
    storeToDoList();
}

listContainer.addEventListener("click", function(e) {
    // здесь будет ваш код
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        storeToDoList();
    } else if (e.target.tagName == "SPAN") {
        e.target.parentElement.remove();
        storeToDoList();
    }
}, false);

function storeToDoList() {
    localStorage.setItem("to-do-list", listContainer.innerHTML);
}

function restoreToDoList() {
    listContainer.innerHTML = localStorage.getItem("to-do-list");
}

restoreToDoList();