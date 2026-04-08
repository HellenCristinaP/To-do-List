import { useState, useMemo } from 'react';

function useTaskFilter(tasks, userName) {
    const [filters, setFilters] = useState({
        status: 'all'
    });

    const filteredTasks = useMemo(() => {
        let result = tasks;

        // Filtrar por usuário
        result = result.filter(task => 
            task.usuario?.userName.userName === userName
        );

        // Filtrar por status
        if (filters.status !== 'all') { // ✅ Se não for null, filtra
            result = result.filter(task => task.status === filters.status);
        }

        return result;
    }, [tasks, userName, filters]);

    return {
        filteredTasks,
        filters,
        setStatus: (value) => setFilters({ status: value }),
        resetFilters: () => setFilters({ status: 'all' })
    };
}

export default useTaskFilter;