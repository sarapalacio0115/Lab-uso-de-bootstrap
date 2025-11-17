
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const alertSuccess = document.getElementById("alert-success");


function showSuccessAlert() {
    alertSuccess.classList.remove("d-none");

    setTimeout(() => {
        alertSuccess.classList.add("d-none");
    }, 2000);
}


function addTask(taskText) {

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    
    li.innerHTML = `
        ${taskText}
        <button class="btn btn-danger btn-sm delete-btn">
            <i class="bi bi-trash"></i>
        </button>
    `;

    taskList.appendChild(li);
}

taskList.addEventListener("click", (e) => {
    if (e.target.closest(".delete-btn")) {
        e.target.closest("li").remove();
    }
});

taskForm.addEventListener("submit", (e) => {
    e.preventDefault(); 

    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    addTask(taskText);   
    showSuccessAlert();  
    taskForm.reset();    
});
