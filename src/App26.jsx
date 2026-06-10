function Modal(props){
    return(
        <div>
            <h2>{props.titulo}</h2>
            <p>{props.conteudo}</p>
            <p>{props.rodape}</p>
        </div>
    )
}

function App26(){
    return(
        <Modal
            titulo="Login"
            conteudo="Digite seus dados"
            rodape="Fechar"
        />
    )
}

export default App26