import './App22.css'

function CardProduto(props) {
    return(
        <div className="cardProduto">
            <h2>{props.nomeProduto}</h2>
            <p>{props.descricao}</p>
            <p>R$ {props.preco}</p>
            <div className='divButton'>
            <a href="" className='btn'>Clique aqui</a>
            </div>
        </div>
    )
}

function ListaProdutos(props){
    return(
        <div className='container'>
            {props.produtos.map((produtos, index) => (
                <CardProduto 
                    nomeProduto={produtos.nomeProduto}
                    descricao={produtos.descricao}
                    preco={produtos.preco.toFixed(2)}
                    key={index}
                />
            ))}
        </div>
    )
}

function App22() {
        const produtos = [
       { 
        nomeProduto: "Notebook", descricao: "Este notebook gamer é uma estação de trabalho e entretenimento portátil de alto desempenho, configurada com componentes de nível entusiasta para processamento gráfico intensivo e multitarefas pesadas.", preco: 5000

       },

       {
        nomeProduto: "Mouse", descricao: "Este mouse gamer é um periférico de alta performance projetado para eSports, oferecendo rastreamento de nível pixel, tempo de resposta instantâneo e ergonomia voltada para longas sessões de uso.", preco: 300
       },

       {
        nomeProduto: "Teclado", descricao: "Este teclado mecânico é um periférico de alto desempenho desenvolvido para entusiastas e jogadores competitivos, oferecendo alta durabilidade, resposta tátil precisa e capacidade de customização avançada.", preco: 500
       }
    ]

    return (
        <>
        <ListaProdutos produtos={produtos}/>
        </>
    )
}

export default App22