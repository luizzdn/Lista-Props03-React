function Card(props){
    return(
        <div>
            <h3>{props.titulo}</h3>
            <p>{props.valor}</p>
        </div>
    )
}

function App27(){
    return(
        <>
            <Card titulo="Clientes" valor="412" />
            <Card titulo="Produtos" valor="2" />
            <Card titulo="Vendas" valor="300" />
            <Card titulo="Avaliações" valor="43" />
            <Card titulo="Média das avaliações" valor="8,4" />
        </>
    )
}

export default App27