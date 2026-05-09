document
  .querySelector("#taskform")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let task = document.querySelector("#tasks").value;

    if (task == "") {
      alert("Enter Value");
      return;
    }

    let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    allTasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(allTasks));
    showTasks();
    document.querySelector("#tasks").value = "";
  });

function showTasks() {
  let result = document.querySelector("#result");
  result.innerHTML = "";
  let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  allTasks.forEach(function (task, index) {
    let li = document.createElement("li");
    li.classList.add("mb-2");
    li.innerHTML = task;
    let btn = document.createElement("button");
    btn.innerHTML = "Delete";
    btn.classList.add("btn", "btn-danger", "btn-sm", "ms-2");
    btn.onclick = function () {
      deleteTask(index);
    };
    li.appendChild(btn);
    result.appendChild(li);
  });
}

function deleteTask(index) {
  let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  allTasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(allTasks));
  showTasks();
}
showTasks();
