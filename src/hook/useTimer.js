import { useState, useEffect, useRef } from "react";
import { formatTime, modes } from "../utils/timeUtils";

export const useTimer = (initialMode = "work") => {
    const [mode, setMode] = useState(initialMode);
    const [seconds, setSeconds] = useState(modes[initialMode]);
    const [isRunning, setIsRunning] = useState(false);
    const [intervalCount, setIntervalCount] = useState(0);
    const intervalCountRef = useRef(intervalCount);

    // Mantener el ref actualizado
    useEffect(() => {
        intervalCountRef.current = intervalCount;
    }, [intervalCount]);

    const changeMode = (newMode) => {
        setMode(newMode);
        setSeconds(modes[newMode]);
        setIsRunning(false);
    };

    useEffect(() => {
        if (!isRunning) return;

        const id = setInterval(() => {
            setSeconds((prev) => {
                if (prev > 0) return prev - 1;

                if (mode === "work") {
                    const newCount = intervalCountRef.current + 1;
                    setIntervalCount(newCount);
                    changeMode("shortBreak");
                } else {
                    changeMode("work");
                }

                return 0;
            });
        }, 1000);

        return () => clearInterval(id);
    }, [isRunning, mode]);

    return {
        mode,
        seconds,
        formatted: formatTime(seconds),
        isRunning,
        setIsRunning,
        setMode: changeMode,
        intervalCount,
    };
};
