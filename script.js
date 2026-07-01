function addTask() {

    const input = document.getElementById('inputTask');

    const taskText = input.value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const newTask = document.createElement('li');

    newTask.textContent = taskText;

    const deleteBtn = document.createElement('button');

    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        newTask.remove();
    };

    newTask.appendChild(deleteBtn);

    const taskList = document.getElementById('taskList');

    taskList.appendChild(newTask);

    input.value = "";
}