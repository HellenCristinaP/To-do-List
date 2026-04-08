import { useState } from "react";
import { NameUser } from "./context";
import { useContext } from "react";

function Form({ setData }) {
    const [novaTarefa, setNovaTarefa] = useState();
    const userName = useContext(NameUser);

    const handleSubmit = (event) => {
        event.preventDefault();
        addTarefa({
            descricao: novaTarefa,
            status: 'incompleto',
            usuario: { userName }
        });
    }

    const addTarefa = async (novaTarefa) => {
        try {
            const response = await fetch('https://69c1cb697518bf8facbc9aee.mockapi.io/tarefas', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(novaTarefa)
            });
            const result = await response.json();
            setData(prev => [...prev, result]);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <fieldset className="flex flex-col items-center gap-4 mb-4">
            <form onSubmit={handleSubmit} className="flex flex-col border gap-2 rounded-2xl p-4">
                <label htmlFor="inputTarefa">Digite sua tarefa</label>
                <input
                    type="text"
                    id="inputTarefa"
                    className="border border-gray-400 p-2 rounded"
                    placeholder="Lavar a louça"
                    onChange={(e) => setNovaTarefa(e.target.value)} />
                <button type="submit" className='bg-green-500 text-white  py-2 rounded-2xl active:bg-green-950'>Adicionar tarefa</button>
            </form>
        </fieldset>
    )
}

export default Form;