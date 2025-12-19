import React from "react";


export const Timer = ({ mode, formatted, intervalCount, isRunning, btnPomodoro, btnShortBreak, btnLongBreak, btnStart }) => {
    return (
        <section className="">
            <div className="tarjeta-timer">
                <div className="mode-buttons">
                <button className={mode === 'work' ? 'active' : ''} onClick={btnPomodoro}>Pomodoro</button>
                <button className={mode === 'shortBreak' ? 'active' : ''} onClick={btnShortBreak}>Short Break</button>
                <button className={mode === 'longBreak' ? 'active' : ''} onClick={btnLongBreak}>Long Break</button>
                </div>

                <div className="timer">{formatted}</div>

                <div className="start-button">
                    <button id="start_Button" onClick={btnStart}>{isRunning ? 'PAUSE' : 'START'}</button>
                </div>
            </div>

            <p className="session-message">
                <span id="interbalo">#{intervalCount}</span> Time to focus!
            </p>
        </section>
    );
};
