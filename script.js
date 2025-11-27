var input = document.getElementById("newTask");
var button = document.getElementById("addTask");
var dateTime = document.getElementById("dateTime");
var table = document.getElementById("taskTableBody");
var clearButton = document.getElementById("clearText");
var emptyRow = document.getElementById("emptyRow");
var tasksRow = Array.from(table.rows).filter(row => row !== emptyRow);

if(tasksRow.length === 0){emptyRow.style.display = "table-row"};

button.addEventListener("click", function() {
    emptyRow.style.display = "none"
    if(input.value == ""){
        alert("cannot insert empyt values");
        return;
    }
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    const td2 = document.createElement("td");
    const td3 = document.createElement("td");
    td1.textContent = input.value;
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Task";

    deleteButton.addEventListener("click", function() {
         tr.remove(); if(tasksRow.length === 0){emptyRow.style.display = "table-row";}
        });

    deleteButton.className = "deleteButton";
    td2.appendChild(deleteButton);
    td3.textContent = dateTime.value;
    tr.appendChild(td1);
    tr.appendChild(td3);
    tr.appendChild(td2);
    table.appendChild(tr);

    input.value = "";
    dateTime.value = "";
});

clearButton.addEventListener("click", function() {
    input.value = "";
    dateTime.value = "";
});