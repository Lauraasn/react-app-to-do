import Navbar from './components/Navbar';
import JogoVelha from './components/JogoVelha';
import ListaTarefas from './components/ListaTarefas';

export default function App() {
  return (
    <>
      <Navbar />
      <h1>Lista de tarefas</h1>
      <p>Insira o que pretende fazer aqui</p>
      <ListaTarefas />
      <JogoVelha />
    </>
  );
}