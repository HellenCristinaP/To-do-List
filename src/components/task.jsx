import { memo } from "react";

const Task = memo(function Task({ nome, id, setData, status }) {
    const deleteTarefa = async (id) => {
        try {
            await fetch(`https://69c1cb697518bf8facbc9aee.mockapi.io/tarefas/${id}`, {
                method: 'DELETE',
            });
            setData(prev => prev.filter(tarefa => tarefa.id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    const atualizarStatus = async (id, statusAtual) => {
        try {
            const response = await fetch(`https://69c1cb697518bf8facbc9aee.mockapi.io/tarefas/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    status: statusAtual === "incompleto" ? "completo" : "incompleto" 
                })
            });
            const result = await response.json();
            setData(prev => prev.map(tarefa =>
                tarefa.id === id ? result : tarefa
            ));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="flex flex-row justify-between my-2 border rounded p-2 w-[85%] items-center bg-transparent">
            <div className='w-[10%] flex justify-center'>
                {status === "incompleto"
                    ? <span 
                        className="cursor-pointer px-2" 
                        onClick={() => atualizarStatus(id, status)}
                      >
                        ☑️
                      </span>
                    : <span 
                        className="cursor-pointer px-2" 
                        onClick={() => atualizarStatus(id, status)}
                      >
                        ✅
                      </span>
                }
            </div>
            
            <p className="mx-5 flex justify-start w-[70%]">
                {nome}
            </p>
            
            <button 
                onClick={() => deleteTarefa(id)} 
                className="bg-red-500 rounded-full py-1 px-3 text-white hover:bg-red-700"
            >
                Excluir
            </button>
        </div>
    );
});

export default Task;
