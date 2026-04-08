import { useState, useContext } from "react";
import { NameUser } from "./context";

function Login() {
    const { setUserName } = useContext(NameUser);
    const [name, setName] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (name.trim() === "") {
            alert("Por favor, digite um nome de usuário válido.");
            return;
        }
        setUserName(name);
    }

    return (
        <div className="bg-blue-950/50 w-full h-full fixed top-0 left-0 z-0">
            <fieldset className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] border rounded-lg p-5 z-10 bg-white">
                <form action="" onSubmit={handleSubmit}>
                    <label htmlFor="inputLogin">Digite seu nome de usuário</label>
                    <input 
                    type="text" 
                    id="inputLogin" 
                    placeholder="Hellen" 
                    className="border rounded py-1 px-4 my-3" onChange={(e) => { setName(e.target.value) }}
                    required />
                    <button type="submit" className="bg-green-600 hover:bg-green-800 text-white font-bold py-1 px-4 rounded">
                        Entrar
                    </button>
                </form>
            </fieldset>
        </div>
    )
}

export default Login;