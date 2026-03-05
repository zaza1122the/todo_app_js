const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Load tasks when page opens
tasks.forEach(task => {
    createTaskElement(task);
});

addBtn.addEventListener("click", function(){
    const taskText = taskInput.value.trim();

    if(taskText === "") return;

    tasks.push(taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    createTaskElement(taskText);

    taskInput.value = "";
});

function createTaskElement(taskText){

    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.onclick = function(){

        li.remove();

        tasks = tasks.filter(task => task !== taskText);
        localStorage.setItem("tasks", JSON.stringify(tasks));
    };

    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}