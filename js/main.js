 document
        .querySelector("#taskform")
        .addEventListener("submit", function (event) {

          event.preventDefault();

          let task = document.querySelector("#tasks").value;

          // validation
          if (task.trim() == "") {
            alert("Enter Value");
            return;
          }

          // get old tasks
          let allTasks =
            JSON.parse(localStorage.getItem("tasks")) || [];

          // add new task
          allTasks.push({
            text: task,
            completed: false,
          });

          // save in localStorage
          localStorage.setItem(
            "tasks",
            JSON.stringify(allTasks)
          );

          // display tasks
          showTasks();

          // clear input
          document.querySelector("#tasks").value = "";
        });

      // show tasks
      function showTasks() {

        let result = document.querySelector("#result");

        result.innerHTML = "";

        let allTasks =
          JSON.parse(localStorage.getItem("tasks")) || [];

        allTasks.forEach(function (task, index) {

          // create li
          let li = document.createElement("li");

          li.classList.add(
            "list-group-item",
            "d-flex",
            "justify-content-between",
            "align-items-center",
            "mb-2"
          );

          // task text
          let span = document.createElement("span");

          span.innerHTML = task.text;

          // if completed
          if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
          }

          // buttons container
          let div = document.createElement("div");

          // check button
          let checkBtn = document.createElement("button");

          checkBtn.innerHTML = "Check";

          checkBtn.classList.add(
            "btn",
            "btn-success",
            "btn-sm",
            "me-2"
          );

          checkBtn.onclick = function () {
            toggleTask(index);
          };

          // delete button
          let deleteBtn = document.createElement("button");

          deleteBtn.innerHTML = "Delete";

          deleteBtn.classList.add(
            "btn",
            "btn-danger",
            "btn-sm"
          );

          deleteBtn.onclick = function () {
            deleteTask(index);
          };

          // append buttons
          div.appendChild(checkBtn);
          div.appendChild(deleteBtn);

          // append text + buttons
          li.appendChild(span);
          li.appendChild(div);

          // append li to ul
          result.appendChild(li);
        });
      }

      // toggle task
      function toggleTask(index) {

        let allTasks =
          JSON.parse(localStorage.getItem("tasks")) || [];

        allTasks[index].completed =
          !allTasks[index].completed;

        localStorage.setItem(
          "tasks",
          JSON.stringify(allTasks)
        );

        showTasks();
      }

      // delete task
      function deleteTask(index) {

        let allTasks =
          JSON.parse(localStorage.getItem("tasks")) || [];

        allTasks.splice(index, 1);

        localStorage.setItem(
          "tasks",
          JSON.stringify(allTasks)
        );

        showTasks();
      }

      // show tasks when page loads
      showTasks();
