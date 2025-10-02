export default class Todo
{
    id;
    name;
    isCompleted;
    
    constructor(id, name, isCompleted)
    {
        this.id = id;
        this.name = name;
        this.isCompleted = isCompleted;
    }
}