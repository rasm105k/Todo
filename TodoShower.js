export default class TodoShower
{   
    showTodos(ulList, array)
    {
        if (array.lenght === 0) 
            return;
    
        ulList.innerHTML = null;
        for (let todo of array)
        {
            var renderedTodoDiv = this.renderTodo(todo);
            ulList.appendChild(renderedTodoDiv);
        }
    }
    
    renderTodo(todo)
    {
        var liElement = document.createElement("li");
        
        var isCompletedString = todo.isCompleted ? "checked" : ""; 
        liElement.innerHTML = 
        `<div id=${todo.id}>
            <p>${todo.name}</p>
            <input type="checkbox" class="isCompletedInput" data-id="${todo.id}" ${isCompletedString}>
            <button data-id=${todo.id} class="removeButton">Remove</button>
        </div>`

        return liElement;
    }
}