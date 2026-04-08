import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
    // Estado que sincroniza com localStorage
    const [value, setValue] = useState(() => {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
    });

    // Salva no localStorage quando o valor mudar
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    // Função para remover do localStorage
    const removeValue = () => {
        localStorage.removeItem(key);
        setValue(initialValue);

    };

    return [value, setValue, removeValue];
}

export default useLocalStorage;
