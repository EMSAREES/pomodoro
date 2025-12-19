import React from "react";

export const Task = ({ btnAdd, viewTasks, onUpdateTask, onDeleteTask, openMenuId, toggleMenu, setMenuRef }) => {
    return (
        <div className="conteiner-task">
            <p>Tasks</p>

            {viewTasks.map((task) => (
                <div key={task.id} className="task-header">
                    <h3>{task.description}</h3>

                    <div 
                        className="task-options-wrapper" 
                        ref={(el) => setMenuRef(task.id, el)}
                    >
                        <button 
                            className="task-options"
                            onClick={() => toggleMenu(task.id)}
                        >
                            <img src="/icons/threedots-white.png" alt="three dots" />
                        </button>

                        {openMenuId === task.id && (
                            <div className="task-dropdown-menu">
                                <button 
                                    className="dropdown-item"
                                    onClick={() => onUpdateTask && onUpdateTask(task)}
                                >
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M11.333 2.00001C11.5084 1.82445 11.7163 1.68506 11.9448 1.58933C12.1733 1.4936 12.4179 1.44336 12.6663 1.44336C12.9148 1.44336 13.1594 1.4936 13.3879 1.58933C13.6164 1.68506 13.8243 1.82445 13.9997 2.00001C14.1752 2.17557 14.3146 2.38345 14.4103 2.61194C14.5061 2.84043 14.5563 3.08501 14.5563 3.33345C14.5563 3.58188 14.5061 3.82646 14.4103 4.05495C14.3146 4.28344 14.1752 4.49132 13.9997 4.66688L5.33301 13.3335L1.33301 14.6669L2.66634 10.6669L11.333 2.00001Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                    Actualizar
                                </button>
                                <button 
                                    className="dropdown-item delete-item"
                                    onClick={() => onDeleteTask && onDeleteTask(task.id)}
                                >
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 4H14M12.6667 4V13.3333C12.6667 13.687 12.5262 14.0261 12.2761 14.2761C12.0261 14.5262 11.687 14.6667 11.3333 14.6667H4.66667C4.31305 14.6667 3.97391 14.5262 3.72386 14.2761C3.47381 14.0261 3.33333 13.687 3.33333 13.3333V4M5.33333 4V2.66667C5.33333 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31305 1.33333 6.66667 1.33333H9.33333C9.68696 1.33333 10.0261 1.47381 10.2761 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                    Eliminar
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ))}

            <div className="add-task" onClick={btnAdd}>
                <button id="open-modal">
                    <img 
                        src="/icons/plus-circle-white.png" 
                        alt="plus circle white" 
                    />
                    Add Task
                </button>
            </div>
        </div>
    );
};