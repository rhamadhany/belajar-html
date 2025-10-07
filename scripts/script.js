import {TodoModel} from "./todoModel.js";

const todos = [];
const todoList = document.getElementById("todo-list");


function updateTodos(newTodo) {
    const storedTodos = JSON.parse(localStorage.getItem("todos")) ?? []
    const index = storedTodos.findIndex(e => TodoModel.fromJson(e).id === newTodo.id);

    if (index !== -1) {
        storedTodos[index] = newTodo.toJson();
    } else {
        storedTodos.push(newTodo.toJson());

    }
    localStorage.setItem("todos", JSON.stringify(storedTodos));

}

function showSnackbarError(message) {
    const contentSnackbar = document.querySelector(".snackbar-error");

    if (contentSnackbar) {
        contentSnackbar.textContent = message;
        contentSnackbar.style.display = "flex";
        setTimeout(() => {
            contentSnackbar.style.display = "none";
        }, 3000)

    }

}

function addNewTodo() {
    try {


        const id = generateId();
        const inputTitle = document.getElementById("input-titleTodo")
        const description = document.getElementById("descriptions-todo")

        if (inputTitle.value === "") {
            throw new Error("Please enter a title");
        }

        if (description.value === "") {

            throw new Error("Please enter a description");
        }


        const newTodo =
            new TodoModel({
                id: id,
                title: inputTitle.value,

                description: description.value,
            })


        todos.push(newTodo);
        updateTodos(newTodo);
        window.location.href = "index.html";

    } catch (error) {

        showSnackbarError(error.message);

    }

}

const saveNewTodo = document.getElementById("save-newTodo");
if (saveNewTodo) {
    saveNewTodo.addEventListener("click", addNewTodo)
}

const addButton = document.getElementById("add-todo");

if (addButton) {
    addButton.addEventListener("click", () => {
        window.location.href = "new-todo.html";
    })
}


function generateId() {
    return "id-" + Math.random().toString(36).substring(2, 9);
}


function initializeTodo() {
    const storeTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    const template = document.getElementById("template-todoItem");
    if (!template) {
        return;
    }

    function updateCheckBox(todoModel, title) {
        if (todoModel.isComplete) {
            title.classList.add("completed");
        } else {
            title.classList.remove("completed");
        }
        updateTodos(todoModel);

    }

    if (storeTodos.length > 0 && Array.isArray(storeTodos)) {
        storeTodos.forEach((item) => {
            const todoModel = TodoModel.fromJson(item);
            const clone = template.content.cloneNode(true);
            const title = clone.querySelector(".todo-title");
            title.textContent = todoModel.title;
            clone.querySelector(".todo-description").textContent = todoModel.description;
            const todoItem = clone.querySelector(".todo-item");

            const checkbox = clone.querySelector(".checkbox");
            checkbox.checked = todoModel.isComplete;
            checkbox.addEventListener("change", (value) => {
                todoModel.isComplete = value.target.checked;

                updateCheckBox(todoModel, title);
            });

            todoItem.addEventListener("click", () => {
                todoModel.isComplete = !todoModel.isComplete;
                checkbox.checked = todoModel.isComplete;
                updateCheckBox(todoModel, title);
            })

            todoList.appendChild(clone);
        });
    }

}

document.addEventListener("DOMContentLoaded", initializeTodo)
fetch("../snackbar.html").then(response => response.text().then(html => {
    document.body.insertAdjacentHTML("beforeend", html);
}))

