import React from "react";

export const Modal = ({ closeModal, addText, updateText, onChange, inputText, isEditMode = false }) => {
    
    const handleSubmit = () => {
        if (isEditMode && updateText) {
            updateText();
        } else if (addText) {
            addText();
        }
        closeModal();
    };

    return (
        <div className="modal" id="taskModal">
            <div className="modal-content">
                <span className="close-button" onClick={closeModal}>&times;</span>
                <h2>{isEditMode ? 'Update Task' : 'Add New Task'}</h2>
                <input 
                    type="text" 
                    onChange={(e) => onChange(e.target.value)}
                    value={inputText}
                    id="taskInput" 
                    placeholder="Enter your task here"
                    autoFocus
                />
                <button id="addTaskButton" onClick={handleSubmit}>
                    {isEditMode ? 'Update Task' : 'Add Task'}
                </button>
            </div>
        </div>
    );
};