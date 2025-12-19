import { useState } from "react";

export const useTask = () => {
    const [inputText, setInputText] = useState("");
    const [tasks, setTasks] = useState([]);

    const addTask = () => {
        if (!inputText.trim()) {
            alert("Por favor, ingresa una tarea válida.");
            return;
        }

        const newTask = {
            id: Date.now(), // ID único basado en timestamp
            description: inputText.trim(),
            completed: false
        };

        setTasks(prev => [...prev, newTask]);
        setInputText("");
    };

    const updateTask = (taskId) => {
        if (!inputText.trim()) {
            alert("Por favor, ingresa una tarea válida.");
            return;
        }
        
        setTasks(prev => 
            prev.map(task => 
                task.id === taskId 
                    ? { ...task, description: inputText.trim() }
                    : task
            )
        );
        setInputText("");
    };

    const deleteTask = (taskId) => {
        setTasks(prev => prev.filter(task => task.id !== taskId));
    };

    return { 
        inputText, 
        setInputText,
        addTask,
        updateTask,
        deleteTask,
        tasks
    };
};