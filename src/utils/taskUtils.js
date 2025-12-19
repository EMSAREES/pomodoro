// ⚠️ DEPRECATED: Este archivo ya no se utiliza
// La lógica de creación de tareas ahora está en useTask.js
// Se mantiene por compatibilidad, pero puede eliminarse

let todoItems = [];

export function taskUtils(description) {
    if (!description.trim()) {
        alert("Por favor, ingresa una tarea válida.");
        return todoItems;
    }

    const lastId = todoItems.length > 0 ? todoItems[todoItems.length - 1].id : 0;

    const newTask = {
        id: lastId + 1,
        description: description,
        completed: false
    };

    todoItems.push(newTask);
    
    return newTask;
}
