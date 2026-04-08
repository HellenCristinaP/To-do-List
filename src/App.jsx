import { useEffect, useState } from 'react'
import './App.css'
import Form from "./components/form"
import Task from "./components/task"
import { NameUser } from "./components/context";
import Login from "./components/login";
import useLocalStorage from './hooks/localStorage';
import useTaskFilter from './hooks/filter';

function App() {
  const [data, setData] = useState([]);
  const [jaCarregou, setJaCarregou] = useState(false);
  const [userName, setUserName, removeUserName] = useLocalStorage("userName", "");

  const { filteredTasks, filters, setStatus } = useTaskFilter(data, userName);
-
  useEffect(() => {
    if (jaCarregou) return;
    const getTarefas = async () => {
      try {
        const response = await fetch('https://69c1cb697518bf8facbc9aee.mockapi.io/tarefas');
        const result = await response.json()
        setData(result);
        setJaCarregou(true);
      } catch (error) {
        console.error(error);
      }
    };
    getTarefas();
  }, [jaCarregou]);

  return (
    <NameUser.Provider value={{ userName, setUserName }}>
      {userName ? (
        <div>
          <header className="flex flex-wrap justify-around my-5">
            <button 
              onClick={removeUserName}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Sair
            </button>
            <h1 className="text-xl font-bold my-3 md:text-2xl">Seja bem-vindo, {userName}!</h1>
          </header>
          
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <select 
                value={filters.status} 
                onChange={(e) => {
                    setStatus(e.target.value);
                }}
            >
                <option value="all">Todas</option>
                <option value="completo">Concluídas</option>
                <option value="incompleto">Pendentes</option>
            </select>
        </div>
          <Form setData={setData} />
          
          <div className="flex flex-col items-center rounded-lg bg-gray-200 p-5 max-w-4xl mx-auto">
            {
              filteredTasks
              .map((tarefa) => (
                <Task 
                  key={tarefa.id} 
                  id={tarefa.id} 
                  nome={tarefa.descricao} 
                  setData={setData} 
                  status={tarefa.status} 
                />
              ))}
          </div>
        </div>
      ) : (
        <Login setUserName={setUserName} />
      )}
    </NameUser.Provider>
  )
}

export default App
