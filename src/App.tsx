//import Navbar from './components/Navbar';
import Tarefa from './components/Tarefa';
import { startTransition, useState } from 'react';
//import JogoVelha from './components/JogoVelha';

function handleSubmit(e) {
  //const [nome, setNome] = useState('');
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const novaTarefa = formData.get('nova-tarefa');
  alert(`Você escreveu: '${novaTarefa}'`)
}

export default function App() {
  const [tarefas, setTarefas] = useState([
    { text: 'Tarefa de exemplo', sending: false, key: 1 }
  ]);
  async function sendTarefa(formData) {
    const sentTarefa = await deliverTarefa(formData.get('tarefa'));
    startTransition(() => {
      setTarefas((tarefas) => [...tarefas, { text:sentTarefa }]);
    });
  }
  return (
    <>
      <h1>Lista de tarefas</h1>
      <p>Insira o que pretende fazer aqui</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="nova-tarefa"></label>
        <input name="nova-tarefa" type="text" />
        <button type="submit">Adicionar</button>
      </form>
      <ul>
        <Thread tarefas={tarefas} sendTarefa={sendTarefa} />
      </ul>
    </>
  );
}