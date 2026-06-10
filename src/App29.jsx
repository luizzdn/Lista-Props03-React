function ListaFiltrada(props){

    const listaFiltrada = props.lista.filter(
        item => item.includes(props.criterio)
    )

    return(
        <ul>
            {listaFiltrada.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    )
}

function App29(){

    const frutas = [
        "Banana",
        "Maçã",
        "Abacaxi"
    ]

    return(
        <ListaFiltrada
            lista={frutas}
            criterio="a"
        />
    )
}

export default App29