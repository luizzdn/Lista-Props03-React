function TabelaGenerica(props){
    return(
        <table border="1">
            <tr>
                {props.colunas.map((coluna, index) => (
                    <th key={index}>{coluna}</th>
                ))}
            </tr>

            {props.dados.map((item, index) => (
                <tr key={index}>
                    <td>{item.nome}</td>
                    <td>{item.idade}</td>
                </tr>
            ))}
        </table>
    )
}

function App25(){

    const colunas = ["Nome", "Idade"]

    const dados = [
        {nome: "Daniel", idade: 22},
        {nome: "Maria", idade: 30}
    ]

    return <TabelaGenerica colunas={colunas} dados={dados}/>
}

export default App25