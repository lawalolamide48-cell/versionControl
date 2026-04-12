// Selecting elements
const form = document.getElementById("todoForm");
const input = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const errorText = document.getElementById("errorText");

// Event listener for form submission
form.addEventListener("submit", (event)=> {
  event.preventDefault(); 

  const inputValue = input.value.trim();

  // validate
  if (inputValue.length < 3) {
    errorText.textContent = "Task must be at least 3 characters";
    errorText.classList.add("error");
    return;
  }

  errorText.textContent = "";

  // Create list item
  const li = document.createElement("li");
  li.textContent = inputValue;

  // Toggle done class when clicked
  li.addEventListener("click", function () {
    li.classList.toggle("done");

    // Extra: change color dynamically
    li.style.color = li.classList.contains("done") ? "green" : "black";
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation(); 
    taskList.removeChild(li);
  });

  // Edit button (Extra challenge: replaceChild)
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";

  editBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    const newTask = prompt("Edit your task:", li.firstChild.textContent);

    if (newTask && newTask.trim().length >= 3) {
      const newLi = document.createElement("li");
      newLi.textContent = newTask + " (Edited)";

      // Re-add buttons to new item
      newLi.appendChild(deleteBtn);
      newLi.appendChild(editBtn);

      // Toggle done again
      newLi.addEventListener("click", function () {
        newLi.classList.toggle("done");
      });

      taskList.replaceChild(newLi, li);
    }
  });

  // Append buttons to li
  li.appendChild(deleteBtn);
  li.appendChild(editBtn);

  // Add to list
  taskList.appendChild(li);

  // Clear input
  input.value = "";
});

// Example of querySelectorAll usage
function logTasks() {
  const allTasks = document.querySelectorAll("#taskList li");
  console.log("Total tasks:", allTasks.length);
}