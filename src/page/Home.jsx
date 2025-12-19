import React, { useState } from "react";
import { Timer } from "../components/Timer";
import { Task } from '../components/Task';
import { Modal } from "../components/Modal";
import { Info } from "../components/info";

import { useTimer } from "../hook/useTimer";
import { useTask } from "../hook/useTask";
import { useModal } from "../hook/useModal";
import { useDropdownMenu } from "../hook/useDropdownMenu";

export const Home = () => {
    // ========== Hooks ==========
    const {
        mode,
        formatted,
        isRunning,
        setIsRunning,
        setMode,
        intervalCount
    } = useTimer();

    const { 
        isOpen, 
        openModal, 
        closeModal 
    } = useModal();

    const { 
        inputText, 
        setInputText,
        addTask,
        updateTask,
        deleteTask,
        tasks  
    } = useTask();

    const {
        openMenuId,
        toggleMenu,
        closeMenu,
        setMenuRef
    } = useDropdownMenu();

    // ========== Estado local ==========
    const [editingTaskId, setEditingTaskId] = useState(null);

    // ========== Handlers del Modal ==========
    const handleOpenAddModal = () => {
        setEditingTaskId(null);
        setInputText("");
        openModal();
    };

    const handleOpenEditModal = (task) => {
        setInputText(task.description);
        setEditingTaskId(task.id);
        closeMenu();
        openModal();
    };

    const handleCloseModal = () => {
        closeModal();
        setEditingTaskId(null);
        setInputText("");
    };

    const handleAddTask = () => {
        addTask();
        handleCloseModal();
    };

    const handleUpdateTask = () => {
        if (editingTaskId !== null) {
            updateTask(editingTaskId);
            handleCloseModal();
        }
    };

    // ========== Handlers de Tareas ==========
    const handleDeleteTask = (taskId) => {
        if (window.confirm('¿Estás seguro de eliminar esta tarea?')) {
            deleteTask(taskId);
            closeMenu();
        }
    };

    return (
        <main>
            <section className="contenedor">
                <div className="contenedor-principal">
                    <Timer
                        mode={mode}
                        formatted={formatted}
                        intervalCount={intervalCount}
                        isRunning={isRunning}
                        btnPomodoro={() => setMode('work')}
                        btnShortBreak={() => setMode('shortBreak')}
                        btnLongBreak={() => setMode('longBreak')}
                        btnStart={() => setIsRunning(r => !r)}
                    />

                    <Task 
                        btnAdd={handleOpenAddModal}
                        viewTasks={tasks}
                        onUpdateTask={handleOpenEditModal}
                        onDeleteTask={handleDeleteTask}
                        openMenuId={openMenuId}
                        toggleMenu={toggleMenu}
                        setMenuRef={setMenuRef}
                    />

                    {isOpen && 
                        <Modal 
                            closeModal={handleCloseModal} 
                            addText={handleAddTask}
                            updateText={handleUpdateTask}
                            onChange={setInputText}
                            inputText={inputText}
                            isEditMode={editingTaskId !== null}
                        />
                    }
                </div>
            </section>

            <section>
                <Info />
            </section>
        </main>
    );
};
