function addTarefa(){

}

function ListaTarefas(){
    return (
        <form onSubmit={addTarefa}>
            <label htmlFor="nova-tarefa"></label>
            <input id="nova-tarefa" type="text" />
            <button type="submit">Adicionar</button>
        </form>
    );
}

export default ListaTarefas;