function Alerta(props) {
    const estilos = {
        sucesso: {
            backgroundColor: "green",
            padding: "10px"
        },
        erro: {
            backgroundColor: "red",
            padding: "10px"
        },
        aviso: {
            backgroundColor: "yellow",
            padding: "10px"
        }
    }

    return (
        <div style={estilos[props.tipo]}>
            {props.mensagem}
        </div>
    )
}

function App24() {
    return (
        <>
            <Alerta tipo="sucesso" mensagem="Operação realizada!" />
            <Alerta tipo="erro" mensagem="Ocorreu um erro!" />
            <Alerta tipo="aviso" mensagem="Atenção!" />
        </>
    )
}

export default App24