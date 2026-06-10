function BotaoCustomizado(props) {
    const estiloBotao = {
        backgroundColor: props.cor,
        padding: props.espacamentoInterno,
        textDecoration: props.decoracao
    }
    return (
        <a href="" style={estiloBotao}>{props.texto}</a>
    )
}

function App23() {

    return (
        <>
                <BotaoCustomizado texto="Clique aqui"
                    cor="green"
                    espacamentoInterno="20px"
                    decoracao="none"
                />
                <BotaoCustomizado texto="Não clique aqui"
                    cor="red"
                    espacamentoInterno="5px"
                    decoracao="none"
                />
        </>

    )
}

export default App23