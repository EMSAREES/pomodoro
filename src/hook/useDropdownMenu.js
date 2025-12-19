import { useState, useRef, useEffect } from 'react';

export const useDropdownMenu = () => {
    const [openMenuId, setOpenMenuId] = useState(null);
    const menuRefs = useRef({});

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (openMenuId !== null) {
                const menuRef = menuRefs.current[openMenuId];
                if (menuRef && !menuRef.contains(event.target)) {
                    setOpenMenuId(null);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [openMenuId]);

    const toggleMenu = (id) => {
        setOpenMenuId(prevId => prevId === id ? null : id);
    };

    const closeMenu = () => {
        setOpenMenuId(null);
    };

    const setMenuRef = (id, element) => {
        menuRefs.current[id] = element;
    };

    return {
        openMenuId,
        toggleMenu,
        closeMenu,
        setMenuRef
    };
};