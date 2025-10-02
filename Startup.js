import TodoList from "./todoList.js"

let todoList = new TodoList();

export default class Startup
{
    loadStructure()
    {
        window.addEventListener("load", () => 
        {
            todoList.show();
        });

        this.addTodoButtonEventListener(todoList);

        var toDoListCompletedElement = document.getElementById("toDoListCompleted");
        var toDoListIncompleteElement = document.getElementById("toDoListInComplete");
        
        this.removeButtonEvent(toDoListCompletedElement);
        this.removeButtonEvent(toDoListIncompleteElement);

        this.isCompletedEvent(toDoListCompletedElement);
        this.isCompletedEvent(toDoListIncompleteElement);
    }

    addTodoButtonEventListener(todoList)
    {
        var addTodosButton = document.getElementById("addTodosButton");
        addTodosButton.addEventListener("click", () =>
        {
            todoList.add();
            todoList.show();
        });
    }

    removeButtonEvent(listElement)
    {
        listElement.addEventListener("click", (e) =>
        {
            let classExists = e.target.classList.contains("removeButton");
            
            if (classExists) 
            {
                let id = parseInt(e.target.dataset.id, 10);
                todoList.remove(id);

                todoList.show();
            }
        });
    }

    isCompletedEvent(listElement)
    {
        listElement.addEventListener("click", (e) =>
        {
            let classExists = e.target.classList.contains("isCompletedInput");

            if (classExists) 
            {
                let id = parseInt(e.target.dataset.id, 10);
                todoList.check(id);

                todoList.show();
            }
        });
    }

}