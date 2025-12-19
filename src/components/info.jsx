import React from "react";

export const Info = () => {
    return (
        <div className="info-container">
            <div className="info-wrapper">
                <div className="info-section">
                    <h3>🍅 ¿Qué es la Técnica Pomodoro?</h3>
                    <p>
                        La Técnica Pomodoro es un método de gestión del tiempo desarrollado por Francesco Cirillo 
                        a finales de los años 1980. Usa un temporizador para dividir el trabajo en intervalos, 
                        tradicionalmente de 25 minutos, separados por breves descansos.
                    </p>
                </div>

                <div className="info-section">
                    <h3>⏱️ Cómo funciona</h3>
                    <ol>
                        <li><strong>Pomodoro (25 min):</strong> Trabaja enfocado en una tarea sin distracciones</li>
                        <li><strong>Short Break (5 min):</strong> Descansa brevemente, levántate y estírate</li>
                        <li><strong>Long Break (15 min):</strong> Después de 4 pomodoros, toma un descanso más largo</li>
                        <li><strong>Repite:</strong> Continúa el ciclo para mantener la productividad</li>
                    </ol>
                </div>

                <div className="info-section">
                    <h3>💡 Consejos para usar Pomodoro efectivamente</h3>
                    <ul>
                        <li><strong>Elimina distracciones:</strong> Apaga notificaciones y cierra pestañas innecesarias</li>
                        <li><strong>Una tarea a la vez:</strong> Enfócate en completar una sola tarea por pomodoro</li>
                        <li><strong>Respeta los descansos:</strong> No los saltes, son esenciales para mantener la concentración</li>
                        <li><strong>Usa los descansos bien:</strong> Levántate, camina, bebe agua o haz estiramientos</li>
                        <li><strong>Planifica tus tareas:</strong> Antes de empezar, lista las tareas que quieres completar</li>
                        <li><strong>Sé flexible:</strong> Ajusta los tiempos si es necesario, pero mantén la estructura</li>
                    </ul>
                </div>

                <div className="info-section">
                    <h3>✅ Beneficios</h3>
                    <ul>
                        <li>Mejora la concentración y productividad</li>
                        <li>Reduce la fatiga mental</li>
                        <li>Ayuda a estimar mejor el tiempo de las tareas</li>
                        <li>Fomenta la toma de decisiones más rápida</li>
                        <li>Aumenta la motivación y sensación de logro</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};