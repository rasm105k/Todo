import Todo from "./Todo.js"
import TodoShower from "./TodoShower.js"

let idCount = 0;
let listOfTodos = new Array();

let completedList = document.getElementById("toDoListCompleted");
let inCompleteList = document.getElementById("toDoListInComplete");

let shower = new TodoShower();

export default class TodoList
{
    add()
    {
        var todoValue = getTodoInputValue();

        if (todoValue == null)
            return;

        let todo = new Todo(idCount, todoValue, false);
        listOfTodos.push(todo);
        idCount++;
    }

    remove(id)
    {
        var todo = listOfTodos.find(x => x.id == id);
        var index = listOfTodos.indexOf(todo);
        listOfTodos.splice(index, 1);
    }

    check(index)
    {
        var todo = listOfTodos.find(x => x.id == index);
        todo.isCompleted = !todo.isCompleted;
    }

    show()
    {
        let activeTodos = this.getTodos(true);
        let inactiveTodos = this.getTodos(false);

        shower.showTodos(completedList, activeTodos);
        shower.showTodos(inCompleteList, inactiveTodos);
    }

    getTodos(isCompleted)
    {
        let inactiveTodos = listOfTodos.filter(x => x.isCompleted == isCompleted);
        return inactiveTodos;
    }
}

function getTodoInputValue()
{

    let todoInputElement = document.getElementById("toDoInputValueId");
    let todoInputValue = todoInputElement.value;

    if (todoInputValue === null)
        return;

    return todoInputValue;
}